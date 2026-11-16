# 爆款图文一键生成脚本使用说明

## 脚本定位
`scripts/generate_topic.js` 是一个开箱即用的命令行工具。无需常驻后台服务，输入命令即从 YouTube 监控库只读读取素材，调用大模型按照“四步爆款公式”重写，并自动启动 Chrome CDP 渲染 1170×1560 高清海报，最终输出多平台发布文案包。

## 运行命令

```bash
# 1. 自动抓取最新一条有转录文本的视频生成
node scripts/generate_topic.js

# 2. 按关键词筛选特定主题（如 DeepSeek、Claude、OpenAI）
node scripts/generate_topic.js --topic "DeepSeek"

# 3. 指定特定视频 ID 生成
node scripts/generate_topic.js --id "DdCEmlAydcw"

# 4. 生成后自动通过 rsync 同步至阿里云生产环境
node scripts/generate_topic.js --topic "DeepSeek" --deploy
```

## 输出物清单 (`output/`)
- `output/cover.png`: 1170×1560 高清大字卡片封面（陶土红人文宋楷、荧光高亮笔触、SF Pro 英数排版）。
- `output/xiaohongshu.md`: 小红书格式图文正文（含 emoji 标题与爆款话题标签）。
- `output/wechat.md`: 微信公众号格式深度长文（分段小标题与导读结构）。
- `output/weibo.md`: 微博短评快讯（精炼锋利观点）。
- `output/meta.json`: 原始视频元数据（来源频道、原标题、视频 ID、生成时间）。
