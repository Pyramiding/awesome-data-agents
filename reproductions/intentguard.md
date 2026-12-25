# IntentGuard 逐题复算

[实战导读](../AGENT_PRACTICE.md) · [论文](https://arxiv.org/abs/2612.38209) · [作者的第七组记录](https://github.com/kilianhuang/intentguard/blob/16f3e9d41c9836fbe2da03c535856b0cdf2aaa25/results/p12_v5_cohort7_clean_ledger.jsonl) · [本仓脚本](../examples/intentguard-audit.mjs)

**少交付 16 个错误答案，其中有多少改对了？** 在作者的第七组记录里，15 个改对，1 个转为澄清或放弃。记录中的调用总数增加了 17 次。

这里比较两种 SQL 超时恢复策略。两组都拿到结构约束，`PromptOnly` 将约束写入提示，`HardGate_v5` 还在执行前用检查器筛掉违反约束的候选。对同一个模型和问题，先比较两种策略的结果，再汇总。

## 从原始记录复算

2026-12-25 使用 Node.js 26.4.0 在仓库根目录运行。脚本只依赖 Node.js 内置模块，校验输入文件后在本地计数。输入来自作者的固定提交 `16f3e9d41c9836fbe2da03c535856b0cdf2aaa25`。

```sh
curl -fsSL https://raw.githubusercontent.com/kilianhuang/intentguard/16f3e9d41c9836fbe2da03c535856b0cdf2aaa25/results/p12_v5_cohort7_clean_ledger.jsonl \
  | node examples/intentguard-audit.mjs
```

若已下载同一文件，可离线执行 `node examples/intentguard-audit.mjs < p12_v5_cohort7_clean_ledger.jsonl`。脚本会拒绝截断或内容变化的文件。

## 怎样读结果

输入有 **48 道题 × 2 个模型**。每行同时给出两种策略的结果，脚本检查 `model` 和 `id` 的组合是否唯一。下表的行表示仅靠提示时的结果，列表示加入执行前检查后的结果。

| 原始结果 | 检查后正确 | 检查后错误交付 | 检查后澄清或放弃 | 合计 |
| --- | ---: | ---: | ---: | ---: |
| 正确 | 71 | 0 | 0 | 71 |
| 错误交付 | 15 | 1 | 1 | 17 |
| 澄清或放弃 | 0 | 0 | 8 | 8 |
| 合计 | 86 | 1 | 9 | 96 |

按模型拆开看，表格每一格都按 `PromptOnly → HardGate_v5` 排列。

| 模型 | 正确数 | 错误交付数 | 澄清或放弃数 | 调用总数 |
| --- | ---: | ---: | ---: | ---: |
| GPT-4.1 | 41 → 46 | 6 → 0 | 1 → 2 | 95 → 101 |
| GPT-4.1-mini | 30 → 40 | 11 → 1 | 7 → 7 | 89 → 100 |
| 合计 | 71 → 86 | 17 → 1 | 8 → 9 | 184 → 201 |

先按 `outcome = CLARIFY_ABSTAIN` 单列未交付的结果。对已交付的结果，使用作者的 `exact_4inst` 和 `silent_wrong` 标签区分正确与错误。调用数按各策略的 `calls` 累加，不能直接折算为费用。

本次复算沿用作者的逐题判定，未调用模型、重跑 PostgreSQL 或独立验证标准答案。两个模型做的是同一批题。论文在另一个无时间戳的 BIRD-Dev 子集上报告两组均答对 32/60，选策略时还要检查任务中实际出现的错误类型。
