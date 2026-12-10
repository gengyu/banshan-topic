#!/usr/bin/env python3
"""Render a 1080x1920 vertical narrated news video from slides using MiMo TTS + ffmpeg."""

import argparse
import base64
import json
import os
import subprocess
import tempfile
import wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import requests

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MIMO_URL = "https://api.xiaomimimo.com/v1/chat/completions"
FONT_CANDIDATES = [
    "/System/Library/Fonts/PingFang.ttc",
    "/System/Library/Fonts/STHeiti Medium.ttc",
    "/Library/Fonts/Arial Unicode.ttf",
]


def load_env(env_path: Path) -> None:
    """Load simple KEY=VALUE pairs from .env without overriding existing env vars."""
    if not env_path.is_file():
        return
    for raw in env_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k, v = k.strip(), v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


def pick_font(size: int) -> ImageFont.FreeTypeFont:
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size, index=2 if path.endswith(".ttc") else 0)
            except Exception:
                return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def synthesize_tts(text: str, voice: str, style: str, out_wav: Path, api_key: str, base_url: str) -> float:
    """Call MiMo TTS once and return actual WAV duration in seconds."""
    resp = requests.post(
        base_url,
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
        json={
            "model": "mimo-v2.5-tts",
            "messages": [
                {"role": "user", "content": style},
                {"role": "assistant", "content": text},
            ],
            "audio": {"voice": voice, "format": "wav"},
            "stream": False,
        },
        timeout=45,
    )
    resp.raise_for_status()
    audio_b64 = resp.json()["choices"][0]["message"]["audio"]["data"]
    out_wav.write_bytes(base64.b64decode(audio_b64))
    with wave.open(str(out_wav), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def wrap_lines(text: str, font: ImageFont.FreeTypeFont, max_w: int, draw: ImageDraw.ImageDraw) -> list[str]:
    """Greedy character-level line wrapping avoiding orphan leading punctuation."""
    no_lead = set("，。！？；：、,.!?;:")
    lines, cur = [], ""
    for ch in text:
        cand = cur + ch
        if draw.textbbox((0, 0), cand, font=font)[2] <= max_w or (ch in no_lead and cur):
            cur = cand
        else:
            if cur:
                lines.append(cur)
            cur = ch
    if cur:
        lines.append(cur)
    return lines[:3]


def compose_frame(
    slide_path: Path,
    subtitle: str,
    header_title: str,
    slide_idx: int,
    slide_total: int,
    progress: float,
    out_png: Path,
) -> None:
    """Compose a 1080x1920 vertical frame with uncropped slide + synced subtitle bar."""
    W, H = 1080, 1920
    canvas = Image.new("RGB", (W, H), (7, 17, 31))
    draw = ImageDraw.Draw(canvas)

    font_tag = pick_font(28)
    font_sub = pick_font(42)
    draw.rounded_rectangle([(44, 38), (336, 94)], radius=28, fill=(16, 42, 76), outline=(56, 189, 248), width=2)
    draw.text((70, 50), "AI 快讯 · 语音解说", font=font_tag, fill=(125, 211, 252))
    draw.text((44, 108), header_title[:24], font=pick_font(26), fill=(148, 163, 184))
    idx_txt = f"{slide_idx:02d} / {slide_total:02d}"
    tw = draw.textbbox((0, 0), idx_txt, font=font_tag)[2]
    draw.text((W - 44 - tw, 50), idx_txt, font=font_tag, fill=(148, 163, 184))

    src = Image.open(slide_path).convert("RGB")
    box_w, box_h = 1004, 1340
    scale = min(box_w / src.width, box_h / src.height)
    nw, nh = int(src.width * scale), int(src.height * scale)
    resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
    ox = (W - nw) // 2
    oy = 160 + (box_h - nh) // 2
    draw.rounded_rectangle([(ox - 4, oy - 4), (ox + nw + 4, oy + nh + 4)], radius=26, fill=(30, 41, 59))
    canvas.paste(resized, (ox, oy))

    sub_box = [(44, 1544), (W - 44, 1824)]
    draw.rounded_rectangle(sub_box, radius=24, fill=(15, 29, 52), outline=(51, 65, 85), width=2)
    lines = wrap_lines(subtitle, font_sub, W - 152, draw)
    line_h = 58
    total_h = len(lines) * line_h
    sy = 1544 + (280 - total_h) // 2
    for ln in lines:
        lw = draw.textbbox((0, 0), ln, font=font_sub)[2]
        draw.text(((W - lw) // 2, sy), ln, font=font_sub, fill=(248, 250, 252))
        sy += line_h

    bar_y0, bar_y1 = 1862, 1874
    draw.rounded_rectangle([(44, bar_y0), (W - 44, bar_y1)], radius=6, fill=(30, 41, 59))
    fill_w = max(12, int((W - 88) * min(max(progress, 0.0), 1.0)))
    draw.rounded_rectangle([(44, bar_y0), (44 + fill_w, bar_y1)], radius=6, fill=(56, 189, 248))

    canvas.save(out_png, "PNG")


def build_video(spec_path: Path, out_mp4: Path, voice: str, style: str) -> None:
    load_env(ROOT / ".env")
    api_key = os.environ.get("MIMO_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("MIMO_API_KEY not found in environment or .env")
    base_url = os.environ.get("MIMO_BASE_URL", DEFAULT_MIMO_URL).strip()

    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    slides = spec["slides"]
    title = spec.get("title", "AI 快讯")
    ffmpeg = os.environ.get("FFMPEG_BIN", "/opt/homebrew/bin/ffmpeg")

    with tempfile.TemporaryDirectory() as tmp_dir:
        tmp = Path(tmp_dir)
        items = []
        for s_idx, s in enumerate(slides, start=1):
            img_path = (ROOT / s["image"]).resolve() if not os.path.isabs(s["image"]) else Path(s["image"])
            chunks = s["lines"]
            for c_idx, line in enumerate(chunks, start=1):
                wav_p = tmp / f"s{s_idx}_c{c_idx}.wav"
                dur = synthesize_tts(line, voice, style, wav_p, api_key, base_url)
                pad = 0.30 if c_idx == len(chunks) else 0.12
                items.append((s_idx, img_path, line, wav_p, dur + pad))

        total_dur = sum(it[4] for it in items)
        elapsed = 0.0
        seg_files = []
        for idx, (s_idx, img_path, line, wav_p, seg_dur) in enumerate(items):
            png_p = tmp / f"frame_{idx:03d}.png"
            seg_p = tmp / f"seg_{idx:03d}.mp4"
            prog = (elapsed + seg_dur * 0.5) / max(total_dur, 0.1)
            compose_frame(img_path, line, title, s_idx, len(slides), prog, png_p)
            elapsed += seg_dur

            cmd = [
                ffmpeg, "-y",
                "-loop", "1", "-t", f"{seg_dur:.3f}", "-i", str(png_p),
                "-i", str(wav_p),
                "-af", f"apad=whole_dur={seg_dur:.3f},aresample=48000",
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30",
                "-vf", "scale=1080:1920",
                "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k",
                "-t", f"{seg_dur:.3f}",
                str(seg_p),
            ]
            subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
            seg_files.append(seg_p)

        concat_list = tmp / "concat.txt"
        concat_list.write_text("\n".join(f"file '{p}'" for p in seg_files), encoding="utf-8")
        raw_mp4 = tmp / "raw.mp4"
        subprocess.run(
            [ffmpeg, "-y", "-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(raw_mp4)],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
        )
        out_mp4.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [
                ffmpeg, "-y", "-i", str(raw_mp4),
                "-c:v", "copy",
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=7",
                "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k",
                "-movflags", "+faststart",
                str(out_mp4),
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
        )
        print(json.dumps({"ok": True, "output": str(out_mp4), "duration_sec": round(total_dur, 2), "segments": len(seg_files)}, ensure_ascii=False))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--spec", required=True, help="JSON path with title and slides[{image, lines}]")
    parser.add_argument("--out", required=True, help="Output MP4 path")
    parser.add_argument("--voice", default="苏打", help="MiMo voice name (default: 苏打)")
    parser.add_argument("--style", default="语速明快自然、吐字清晰，资讯科普男声播报", help="TTS style prompt")
    args = parser.parse_args()
    build_video(Path(args.spec), Path(args.out), args.voice, args.style)


if __name__ == "__main__":
    main()
