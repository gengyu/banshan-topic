#!/usr/bin/env bash
set -euo pipefail

# 从远程执行机 ssh mm 同步最新代码、Git 提交与 output/ 产物到本机，并推送 GitHub origin/main
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REMOTE_DIR="/Users/gengyu/code/banshan-topic"
cd "$ROOT"

echo "[1/4] 检查 ssh mm 连通性..."
ssh -o BatchMode=yes -o ConnectTimeout=5 mm true

echo "[2/4] 从 mm 拉取 Git 提交..."
git fetch "ssh://mm${REMOTE_DIR}" main
git merge --ff-only FETCH_HEAD

echo "[3/4] 同步 mm 工作区与 output/ 产物..."
rsync -av --delete \
  --exclude '.git' \
  --exclude '.DS_Store' \
  --exclude 'vendor/humanizer-zh/.git' \
  "mm:${REMOTE_DIR}/" "$ROOT/"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "[3.5/4] 检测到 mm 未提交改动，本机自动提交并同步 Git 元数据..."
  git add -A
  git commit -m "sync: from mm ($(date '+%Y-%m-%d %H:%M'))"
  rsync -a "$ROOT/.git/" "mm:${REMOTE_DIR}/.git/"
fi

echo "[4/4] 推送至 GitHub (origin/main)..."
git push origin main

echo "✅ 同步完成：mm ➔ 本机 ➔ GitHub (HEAD: $(git rev-parse --short HEAD))"
