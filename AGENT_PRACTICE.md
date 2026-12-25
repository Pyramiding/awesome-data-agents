# Data Agent 执行与评测实战

[项目练习](PROJECT_GUIDE.md#从问数到验收) · [设计评审模板](DESIGN_REVIEW.md) · [实录与讲义](TALKS.md) · [执行与评测资料](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-18-agent-execution-eval#library) · [查询校验与恢复](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-query-verification#library)

想知道同一次修复能否帮到下一题，可继续读[自我进化、记忆与错误修复](AGENT_LEARNING.md)。[复算记录](reproductions/memory-transfer.md)分别报告同库新题的首答表现和另一组实验中允许重试后的最终表现。

先用两个 SQLite 例子找出查询里不容易察觉的错误，再看改写策略能修正多少条、少回答多少条、额外用了多少次调用。样例数据均为虚构，无需模型或云服务。

## 三条查询结果相同，怎样找出漏写的条件

问「二楼有多少本纸质书？」起初只有二楼的纸质书和一楼的有声书各一本。只筛楼层、只筛载体和同时筛两项都会选中同一本书。要区分这三条查询，只需把已有的楼层和载体重新组合。

```sh
sqlite3 -header -column :memory: < examples/filter-counterexample.sql
```

| 数据逐步变化 | 同时筛两项 | 漏掉楼层 | 漏掉载体 |
| --- | ---: | ---: | ---: |
| 初始两本书 | 1 | 1 | 1 |
| 加入一楼纸质书 | 1 | 2 | 1 |
| 再加入二楼有声书 | 1 | 2 | 2 |

第一条新增记录只违反楼层条件，第二条只违反载体条件。哪次计数偏大，就能定位漏掉了哪项。这个做法适合为查询设计回归测试。论文讨论了单表区间条件组合的保证范围，本仓只运行了上面这个独立示例。 [样例 SQL](examples/filter-counterexample.sql) · [Right Rows, Wrong Rule?](https://arxiv.org/abs/2612.41206)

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

## 执行前检查能修正多少次错误

SQL 超时后，保留原查询的逻辑可能连错误也一起保留。IntentGuard 根据原问题和表定义提取约束，检查新查询的时间范围和关联粒度。Pipette 则在查询使用的数据快照里检查重复、并列和空值。前者适合研究改写时如何保留意图，后者适合研究哪些错误必须读取数据才看得出来。 [IntentGuard](https://arxiv.org/abs/2612.38209) · [Pipette](https://arxiv.org/abs/2612.33805)

本仓按模型和题号复算了 IntentGuard 第七组的 **96 对公开结果**。只给提示时，17 个答案错误但仍交付。加入检查后，其中 15 个改对，1 个转为澄清或放弃，1 个仍答错。两组调用总数分别为 184 和 201。这里沿用作者的判定标签，下面的三种策略另列为实验设计。 [运行命令与逐项对照](reproductions/intentguard.md)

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
| 为合成题目构造可执行的库，检查不同候选能否产生不同结果 | [BridgeSQL](https://arxiv.org/abs/2612.36467) |
| 从成功会话中发现重复重试，评估修订目录后的效果 | [GitHub Qubot](https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/) |
| 多文件工作区分析与表格结果 | [DataSpace](https://arxiv.org/abs/2608.03451) |
| 连续任务中经验复用的收益与成本，以及数据变化后的适应 | [FDABench2](https://arxiv.org/abs/2612.16865) |
