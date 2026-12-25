# 多智能体协作、任务规划与工具调用

[资料总览](README.md) · [网页版专题](https://pyramiding.github.io/awesome-data-agents/?topic=coordination#library) · [本批资料](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-agent-coordination#library) · [离线复算](reproductions/agent-coordination.md)

**一条轨迹里既有取数，也有预测，为什么还可能失败？** 如果查询只返回任务编号，预测就得等到数据就绪。同样两个工具名，既可能表示一次成功的同步调用，也可能表示下游抢跑。要评估协作质量，需要把计划、实际执行和最终交付分开看。

## 先选一条路线

| 想验证的问题 | 先读什么 | 动手留下什么 |
|---|---|---|
| 规划角色值得单独拆出来吗？ | [MACT 论文](https://aclanthology.org/2025.findings-naacl.54/) · [会议视频](https://aclanthology.org/2025.findings-naacl.54.mp4) · [作者样例](https://github.com/boschresearch/MACT/blob/1aeba16eaa0ae33e1e9d10596cf05bb684279ef7/datasets_examples/tat.jsonl) | 固定编程模型和总预算，记下每道题的计划、代码执行次数、最终答案 |
| 何时停止追加推理？ | [MATA 论文](https://aclanthology.org/2026.findings-acl.1672/) · [调度配置](https://github.com/AIDASLab/MATA/blob/6712ad8c21a81b6a3d828d5493b6e461c0de93ed/README.md) · [作者实验](https://github.com/AIDASLab/MATA/tree/6712ad8c21a81b6a3d828d5493b6e461c0de93ed/experiments) | 固定精炼上限，对照开关调度器前后的准确率、调用次数与尾延迟 |
| 任务之间要传什么？ | [AV-SQL](https://arxiv.org/abs/2604.07041) · [中间视图](https://github.com/pminhtam/AV-SQL/blob/84e276d70b981bd17f0ceada91aba843ee960066/av_sql/cte_agent.py) · [规划与修订](https://github.com/pminhtam/AV-SQL/blob/84e276d70b981bd17f0ceada91aba843ee960066/av_sql/sql_agent.py) | 记录每个中间视图的主键和行粒度，找出第一次丢行或重复计数的位置 |
| 多个执行者怎样共用数据？ | [UrbanDS](https://arxiv.org/abs/2607.26724) · [数据与任务](https://github.com/zhou-zl18/UrbanDS/tree/12719bfdbd8271297a8f2d9d517d78a62433f4e9/UrbanDSBench) · [评测入口](https://github.com/zhou-zl18/UrbanDS/blob/12719bfdbd8271297a8f2d9d517d78a62433f4e9/run_urbandsbench.py) | 画出数据集图和实际执行图，区分选错数据与执行出错 |
| 报告应该怎样验收？ | [AIDABench](https://arxiv.org/abs/2603.15636) · [数据](https://huggingface.co/datasets/MichaelYang-lyx/AIDA) · [评分入口](https://github.com/MichaelYang-lyx/AIDABench/blob/6dd420687db8bf8d10a9fe5e1cc5b751fe7ba043/evaluation/run.py) | 分开保存数值答案、图和文件的评分。凡是不可读取的文件，先排查交付步骤 |

另读 [DataSeer](https://aclanthology.org/2026.findings-acl.787/) 的管理角色如何压缩记忆、修订计划并汇总多条探索路径。这里仅核对到论文。上表中的复现实验是阅读建议，本仓已执行的两项检查见下文。

## 沿一次追问检查分工

假设要给虚构的图书馆画一张借阅趋势图。读者第二轮要求“只统计纸质书”。下面是一种可以独立测试的设计。

| 阶段 | 角色交给下一步的内容 | 最小失败用例 |
|---|---|---|
| 规划 | 问题版本、时间范围、借阅事件的定义、数据快照、依赖项 | 第二轮沿用了第一轮的全品类条件 |
| 并行执行 | 按月统计和按类别统计可以同时跑，均需带回问题版本、筛选条件和结果位置 | 两路都成功，一路仍含电子书 |
| 合并 | 核对快照、范围、分类是否互斥且穷尽，再核对两路总数 | 两路总数碰巧一致，但筛选条件不同 |
| 重新规划 | 失效的分支及其下游图表、解释重新计算，保留仍有效的元数据 | SQL 已更新，导出的图沿用旧缓存 |
| 交付 | 数表、趋势图、每项结论对应的查询与来源 | 报告有图，但图中的统计区间与表格不同 |

延伸阅读可对照 [京东 JoyDataAgent 的预定义流程](https://github.com/jd-opensource/joyagent-jdgenie/blob/2417e0b8b636d941ad5fb14c59b20dddfef5375d/README_DataAgent.md)、[阿里云的追问处理](https://developer.aliyun.com/article/1795563) 和 [腾讯云的多路检索](https://developer.cloud.tencent.com/article/2757873)。想看实际的并行派发与终止条件，直接查 [AWS Data Explorer 状态图](https://github.com/aws-samples/sample-agentcore-for-data-analysis-agent/blob/bf6ee941126d8d781f56a027b6dd7dde4fc923e2/docs/guides/agent-graph.md) 中的 `ConductAnalysis` 与 `AnalysisComplete`。路由指令能表明主管准备分派任务，执行结果还要查子图里的调用记录。

## 两个可以离线复核的问题

### 1. 总准确率相同，哪些题变了？

[Analyst Agent](https://github.com/PriyankaSIRIKONDA/analyst-agent/blob/0fc49da47a812bb043e82d9fd5548c3bfb28c259/README.md) 在 BIRD 子集上有完整流程和关闭修复两份结果，各答对 **80 / 148**。其中 74 道都对，6 道只在完整流程答对，另 6 道只在关闭修复后答对。完整流程中实际触发修复的 6 道题，没有一道发生对错变化。

因此下一步值得回放的是**没有触发修复却发生变化的 12 道题**。先比较提示、首次查询和首次工具返回。若要估计修复本身的收益，可以在同一失败点保存状态，从同一份输入分叉，比较允许修复与直接停止，重复采样并计入额外成本。现有公开结果只支持配对描述。

### 2. 已调用所有工具，依赖是否满足？

[Databricks 实例](https://www.databricks.com/blog/what-happened-what-will-happen) 把取数和预测串起来。[单项评分函数](https://github.com/databricks-industry-solutions/tabpfn-databricks/blob/8ce39d6fc6ca432703e763f934a1c45083c6a757/agent/multiagent/agent_server/evaluate_e2e.py) 检查所需工具名是否出现。本仓用五条合成轨迹运行该函数，其中逆序和未就绪两例也通过了这一项。实际验收还要记录请求标识、返回状态和下游使用的数据版本。同步取数成功时可以跳过轮询。

[复算命令、全部计数与五条轨迹](reproductions/agent-coordination.md) · [配对统计脚本](examples/tool-ablation.py) · [顺序检查脚本](examples/tool-workflow.py)

## 怎样比较单智能体和多智能体

1. **控制预算。** 用同一组题、模型、工具权限、数据版本、总 token 和超时上限。比较单角色、多次采样、显式分工三组。多次采样组有助于判断改进是否仅来自额外尝试。
2. **记录交接。** 每个步骤记录上游任务、输入版本、返回状态、产物标识和消耗。把计划里有但未执行、执行后没有结果、已有结果却未被下游使用分开计数。
3. **分别看质量与代价。** 逐题报告谁对谁错、工具失败率、每题总消耗与墙钟时间。并发可能缩短等待时间，同时增加总调用量。对照 [Deep Insight 的版本评测](https://github.com/aws-samples/sample-deep-insight/blob/169b1b7288eaf6048dad5065d2600dc9d4844798/eval-harness/README.md) 与 [执行记录](https://github.com/aws-samples/sample-deep-insight/blob/169b1b7288eaf6048dad5065d2600dc9d4844798/docs/features/ops-dashboard/agent-trace.md)。
4. **复核失败归因。** 用 [DBHub 工具接口](https://github.com/bytebase/dbhub/blob/c8ed7cff5c13d39fc986ce7a119b001c774f82ab/README.md) 对比预定义参数查询和通用 SQL，再看 [瑶池的规划与执行校验分工](https://developer.aliyun.com/article/1710941)。保留错误发生时的原始状态，先确认是工具选择、参数、执行还是验收环节出了偏差。

[继续看工程分享与比赛回放](TALKS.md#多智能体协作与工具调用) · [执行与评测](AGENT_PRACTICE.md) · [记忆与修复](AGENT_LEARNING.md) · [轨迹与奖励](AGENT_TRAINING.md)
