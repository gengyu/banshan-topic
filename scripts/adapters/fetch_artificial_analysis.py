#!/usr/bin/env python3
"""
fetch_artificial_analysis.py — 适配器：从 Artificial Analysis 获取大模型跑分与价格
信源编号: SRC_01
用途: 专门获取全球主流大模型客观独立评测质量分、代码代理指数、流式吞吐及价格账本。
"""

import os
import json
import urllib.request
import urllib.error

API_URL = "https://artificialanalysis.ai/api/v2/language/models/free"

def fetch_benchmarks(api_key=None):
    key = api_key or os.environ.get("ARTIFICIAL_ANALYSIS_API_KEY")
    if not key:
        # 回退至本地已校验结构化快照
        local_cache = os.path.join(os.path.dirname(__file__), "..", "..", "output", "benchmark_data.json")
        if os.path.exists(local_cache):
            with open(local_cache, "r", encoding="utf-8") as f:
                data = json.load(f)
                return data.get("rankings", [])
        raise ValueError("缺少 ARTIFICIAL_ANALYSIS_API_KEY，且未找到本地快照缓存")

    req = urllib.request.Request(API_URL, headers={"x-api-key": key, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"Artificial Analysis API 请求失败 HTTP {e.code}: {e.read().decode('utf-8')[:200]}")

if __name__ == "__main__":
    try:
        items = fetch_benchmarks()
        print(f"成功获取 {len(items)} 条权威模型跑分记录")
    except Exception as e:
        print(f"获取状态: {e}")
