# Data Agent 执行与评测实战

[项目指南](PROJECT_GUIDE.md) · [设计评审模板](DESIGN_REVIEW.md) · [本批资料](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-18-agent-execution-eval#library)

从一个查询能执行、结果却出错的公开样例起步。先记录错误产生的环节，再设计工具反馈和修复策略，最后用成对实验检验效果。

## 复现一对多关联造成的计数偏差

任务是统计至少有一个主题标签的书籍产生了多少次借阅。每笔借阅按 `loan_id` 计一次。样例使用虚构图书和借阅记录，两张表在内存中创建。

```sh
sqlite3 -header -column :memory: < examples/join-cardinality.sql
```

| 样例 | 关联后的行数 | 去重借阅 ID 数 | 用 `EXISTS` 计算的借阅次数 |
| --- | ---: | ---: | ---: |
| 初始数据 | 5 | 3 | 3 |
| 给已打标签的书多加一个标签 | 7 | 3 | 3 |

直接在关联结果上用 `COUNT(*)` 会把一笔借阅的多个标签分别计入。给已覆盖的书多加一个标签，真实借阅数应保持为 3。这个数据变体能暴露关联粒度的错误，即使两种写法在每本书只有一个标签的数据上碰巧给出相同结果。 [样例 SQL](examples/join-cardinality.sql)

本仓运行了上表中的两组 SQLite 查询。执行恢复流程和模型对照是下文的复现设计。

## 大模型应用中的执行与恢复

| 环节 | 实现要点 | 调试时应看到什么 |
| --- | --- | --- |
| 取数 | 记录调用者权限、数据快照及查询标识，为工具返回约定成功、超时和失败状态。 | 执行耗时、实际查询、返回行数和工具错误。 |
| 校验 | 在知道预期粒度时检查关联前后的行数和唯一键。为重点指标保存可独立计算的对账规则。 | 哪条规则被触发、引用了什么结果、失败发生在哪一步。 |
| 恢复 | 保留已验证的中间结果。修改上游查询时，重跑依赖该查询的步骤。超时后先查原查询状态，按运行结果决定是否重试。 | 原查询和修正查询的关联、复用的步骤，以及重新校验的结果。 |

用 Datus 练习时，可以从固定版本的聊天节点跟踪一次工具调用，再检查执行记录能否把最终结果连回原查询。NVIDIA 的赛后复盘可用来对照模式探查和工具收敛后，分析主循环需要接收哪些信息。 [Datus 聊天节点](https://github.com/Datus-ai/Datus-agent/blob/v0.4.6/datus/agent/node/chat_agentic_node.py) · [NVIDIA 赛后复盘](https://developer.nvidia.com/blog/building-reliable-data-analytics-agents-lessons-from-the-kdd-cup/)

需要练习服务身份、跨会话状态和调用延迟时，可按 Google Codelab 把只读查询接入云端，并检查 Cloud Trace。 [Google ADK 实操](https://codelabs.developers.google.com/next26/adk-deploy-scale)

## Agent 策略的对照实验

沿同一批任务比较三种策略。固定模型版本、工具权限、数据快照，以及单题的 Token 和工具调用上限。

1. **ReAct 基线**让模型自己决定下一次调用。
2. **固定校验流程**在每次生成与执行之后安排同样的校验，再按校验结果决定是否修复。
3. **根据执行结果选择动作**。观察到行数放大、列类型不一致或查询异常时，由策略决定探查、重写、澄清或停止。

记录通过的任务数、修复成功数、原本正确却被改错的任务数、工具调用次数、Token 数和耗时。按关联放大、空结果、数据缺失和超时检查失败轨迹。对照时应让各组访问相同工具，实际消耗按组报告。

评测候选排序时，可以给各策略同一批执行候选。先用标准答案计算 `Oracle@N`，即至少一个候选正确的任务比例，再用相同候选衡量实际排序器的首选正确率。标准答案用于离线打分。对话与工具选择可跟做 BIRD-INTERACT，候选 SQL 的区分性验证可参照 DPC。 [BIRD-INTERACT](https://arxiv.org/abs/2510.05318) · [DPC](https://aclanthology.org/2026.acl-long.313/)

如果正确路径经常进入候选、首选仍经常出错，可以继续比较手写规则与轨迹评分模型。训练和测试按数据空间切分，避免相同表结构的近似任务同时进入两边。DataPRM 提供过程评分与轨迹重排的案例，BIRD-RL 展示如何在有状态的 SQL 环境中训练逐步修正。 [DataPRM](https://doi.org/10.1145/3770855.3819049) · [BIRD-RL](https://arxiv.org/abs/2610.29426)

## 按任务选择评测材料

| 要检验什么 | 可从哪里开始 |
| --- | --- |
| 澄清、报错后继续做任务、工具交互轨迹 | [BIRD-INTERACT](https://github.com/bird-bench/BIRD-Interact) |
| 自动生成反例数据以区分候选 SQL | [DPC](https://github.com/HKUSTDial/DPC) |
| 多文件工作区分析与表格结果 | [DataSpace](https://arxiv.org/abs/2608.03451) |
| 连续任务中经验复用的收益与成本，以及数据变化后的适应 | [FDABench2](https://arxiv.org/abs/2612.16865) |
