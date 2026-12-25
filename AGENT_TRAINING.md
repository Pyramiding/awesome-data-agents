# Data Agent 强化学习、轨迹优化与奖励模型

[返回总览](README.md) · [专题资料库](https://pyramiding.github.io/awesome-data-agents/?topic=training#library) · [数据与评分实测](reproductions/agent-rewards.md) · [自我进化与记忆](AGENT_LEARNING.md)

**奖励更高，分析就更准吗？** 假设一个 Agent 提交了正确的数字，却引用了错误的单元格。只核对答案会放过这个错误。只检查引用格式也会放过它。要验证改进来自哪里，先分清谁生成候选、谁提供反馈、谁决定最后采用哪个答案。

| 想做的事 | 从这里入手 | 第一项检查 |
| --- | --- | --- |
| [强化学习](https://pyramiding.github.io/awesome-data-agents/?topic=training&tag=reinforcement-learning#library) | [Agent Lightning 的 SQL 示例](https://github.com/microsoft/agent-lightning/blob/6db3c73dc0af2e50fe80e56873a57c1703f1b2a7/examples/spider/README.md) | 哪些工具调用对应的模型输出会参与参数更新？ |
| [轨迹优化](https://pyramiding.github.io/awesome-data-agents/?topic=training&tag=trajectory-optimization#library) | [DARE-Bench 的轨迹筛选](https://www.snowflake.com/en/blog/engineering/dare-bench-llm-data-science-workflows/) | 每题保留几条？被丢掉的题是否更难？ |
| [奖励模型](https://pyramiding.github.io/awesome-data-agents/?topic=training&tag=reward-model#library) | [GradeSQL](https://arxiv.org/abs/2606.30851) 和 [V-tableR1](https://aclanthology.org/2026.findings-emnlp.2306/) | 评估器判断最终输出还是中间过程？错误答案能拿多少分？ |
| [可验证奖励](https://pyramiding.github.io/awesome-data-agents/?topic=training&tag=verifiable-reward#library) | [Spreadsheet-RL](https://github.com/Spreadsheet-RL/Spreadsheet-RL/blob/1f482b0d10c36665b9a373682f49819d3f0ffdaa/README.md) | 核对数值、是否含公式和格式后，还有哪些错误会漏掉？ |

## 先做两个不需要 GPU 的实验

**实验一，检查奖励模型的训练样本。** GradeSQL 平衡版按行统计有 15,343 个正例和同样多的负例。按同题 SQL 原文去重后，正负例分别为 9,242 和 10,361。用重复候选训练会改变每道题的权重。先决定想学习模型实际生成的频率，还是更多不同写法之间的差别。[两个固定版本与复算命令](reproductions/agent-rewards.md#复算命令)

**实验二，检查分数怎样影响候选排序。** 固定一个答对且有坐标标记的输出，调用 V-tableR1 的评分函数。把过程分从 0.49 调到 0.50，奖励从 1.2 变为 2.0。实际部署前，可以从阈值两侧各抽一批样本，人工复核是否值得给出这么大的差别。[12 次调用的输入与输出](reproductions/agent-rewards.md#运行作者评分函数)

上述实验只读公开训练文件、运行评分代码。下面的训练、模型推理与线上对照属于作者材料或建议实验。

## 怎样让同一条轨迹提供有用的训练信号

设想用户问「图书馆二楼有多少本纸质书」。[独立 SQLite 样例](examples/filter-counterexample.sql)里，只筛楼层、只筛载体、两个条件都筛，最初都返回 1。加入一楼纸质书和二楼有声书后，三条查询才会分出对错。

1. **先验证评分依据。** 如果只比初始库中的输出，三个候选的二值奖励全是 1，靠组内相对奖励无法区分它们。保留参考查询，并在两份变化后的数据上复查。没有可靠参考结果时，单独标记这道题。
2. **再决定哪些轨迹值得保留。** 给每条轨迹保存题号、环境版本、工具动作、执行结果、终答与分项得分。按题或数据库先划分训练与评测，再采样。让同一道题的不同改写留在同一侧。
3. **最后比较更新前后。** 固定题目、模型起点和调用预算。先比较相同候选上的选择规则，再比较策略能否生成更好的候选。若只有第二次采样才答对，单独记录重试成本。

### 三条实现路线

| 工程起点 | 怎样跟做 | 环境与边界 |
| --- | --- | --- |
| [Microsoft Agent Lightning](https://github.com/microsoft/agent-lightning/tree/6db3c73dc0af2e50fe80e56873a57c1703f1b2a7/examples/spider) | 看 [SQL 判分](https://github.com/microsoft/agent-lightning/blob/6db3c73dc0af2e50fe80e56873a57c1703f1b2a7/examples/spider/sql_agent.py) 和 [角色选择](https://github.com/microsoft/agent-lightning/blob/6db3c73dc0af2e50fe80e56873a57c1703f1b2a7/docs/how-to/train-sql-agent.md)。先设 `agent_match` 为 `write`，再把检查角色纳入。两组保持相同终局判分。 | 固定 v0.x 示例。进入 `examples/spider` 后，`python sql_agent.py` 需要兼容模型服务，`python train_sql_agent.py qwen` 的作者配置至少用一张 40 GB GPU。[Spider 数据](https://yale-lily.github.io/spider) |
| [EnumGRPO](https://github.com/Flitternie/EnumGRPO/blob/16210e6d511ebd7282a3c9d2209774792a12b808/README.md) | 从 [SWAN 数据](https://github.com/Flitternie/EnumGRPO/tree/16210e6d511ebd7282a3c9d2209774792a12b808/swan) 和 [默认配置](https://github.com/Flitternie/EnumGRPO/blob/16210e6d511ebd7282a3c9d2209774792a12b808/learning/config.yaml) 开始。每题五次尝试，质量分综合正确率、行级和单元格 F1，再按组内相对成本扣分。 | 需要 DuckDB 与模型端点。核对固定版 40 个学习题号与 80 个评测题号，交集为空。更新的是规划经验池，模型参数保持不变。[论文](https://arxiv.org/abs/2606.03152) |
| [DABStep 评测环境](https://github.com/EnvCommons/DABStep/blob/eb41445948f7b6421292ca13b6255e807d2a57e3/README.md) | 查看 [终答评分](https://github.com/EnvCommons/DABStep/blob/eb41445948f7b6421292ca13b6255e807d2a57e3/dabstep.py)，把同一个答案写成不同格式，再换成数值错误的答案，观察归一化后的 0/1 分。 | [公开任务](https://huggingface.co/datasets/adyen/DABstep)与托管环境分开使用。托管版本需 OpenReward 权限，项目说明列出 ORLv1。 |

**一个值得复测的成本问题。** 按 EnumGRPO 的默认配置，某计划用了 200 个模型算子 token。同组最少 100、最多 300 时，它的归一化成本为 0.5。若只把最贵的候选改为 1,100，它的成本变成 0.1。在步数和质量不变时，这条计划的奖励因此增加 `0.2 × 0.7 × (0.5 − 0.1) = 0.056`。这是按公式构造的例子。跨组比较时还应公布原始 token 数和工具调用次数。

## 十篇论文的复现入口

### 先固定候选，比较评分器

| 论文 | 最小对照 | 公开材料及门槛 |
| --- | --- | --- |
| [GradeSQL · SURGeLLM](https://arxiv.org/abs/2606.30851) | 保持候选不变，对比多数票、可执行性和结果奖励模型（ORM）。 | [代码](https://github.com/sisinflab/GradeSQL/blob/9b59d6ca2f5944d22f6d375e097779163c99da21/README.md) · [训练数据](https://huggingface.co/datasets/sisinflab-ai/GradeSQL-training-dataset-bird-balanced) · [7B 权重](https://huggingface.co/sisinflab-ai/GradeSQL-7B-ORM-Bird)。公开材料来自早期同名项目。 |
| [Reward-SQL · SIGMOD](https://arxiv.org/abs/2505.04671) | 对比分步公共表表达式的过程奖励模型（PRM）用于 Best-of-N 选择与用于策略更新。 | [评分接口](https://github.com/ruc-datalab/RewardSQL/blob/5717414da1574261c128d4b0ed1e9336e7a85da0/evaluation/prm_api.py) · [候选选择](https://github.com/ruc-datalab/RewardSQL/blob/5717414da1574261c128d4b0ed1e9336e7a85da0/evaluation/evaluate_bestofN.sh) · [BIRD](https://bird-bench.github.io/)。公开代码早于 v3。 |
| [CAPER](https://arxiv.org/abs/2606.03327) | 对一个子句做受控修改，检查过程模型能否定位第一个错误。 | [奖励实现](https://github.com/banrichard/RL-NL2SQL/blob/878e8e25aa108691bb0cb1972f2176ffdaf384e3/algorithm/reward_func.py) · [训练脚本](https://github.com/banrichard/RL-NL2SQL/blob/878e8e25aa108691bb0cb1972f2176ffdaf384e3/scripts/rm_train.sh)。过程标注、模型和路径需自行准备。 |
| [V-tableR1 · EMNLP Findings](https://aclanthology.org/2026.findings-emnlp.2306/) | 改变坐标、数值或关键步骤，分别检查训练标签、预测过程分和最终奖励。 | [标签生成](https://github.com/JiangYubo4399/V-tableR1/blob/48f249a42276e0aea204ab046f6cd7f1e17f1ab0/recipe/v_table_r1/critic_data.py) · [评分函数](https://github.com/JiangYubo4399/V-tableR1/blob/48f249a42276e0aea204ab046f6cd7f1e17f1ab0/recipe/v_table_r1/reward.py)。完整训练另需人工核验数据与模型权重。 |

### 再固定预算，比较不同轨迹

| 论文 | 先看哪一步 | 代码、数据或权重 |
| --- | --- | --- |
| [MTSQL-R1 · ACL](https://aclanthology.org/2026.acl-long.1563/) | 将多轮生成、执行验证和上下文一致性分开。比较逐轮正确率和整段会话成功率。 | [规则奖励](https://github.com/taichengguo/MTSQL-R1/blob/a720f970c4308980812d830bd60f1d69f2ab57fa/verl/utils/reward_score/text2sql_process.py) · [CoSQL](https://yale-lily.github.io/cosql) · [4B 模型](https://huggingface.co/taicheng/MTSQL-R1-CoSQL-4B) |
| [MARS-SQL · ICML](https://proceedings.mlr.press/v306/yang26dh.html) | 先比较候选中是否有正确解，再检查验证角色能否把它挑出来。 | [训练配置](https://github.com/YangHaolin0526/MARS-SQL/blob/0ece2afaba42b66ec99c8cbc3252ea091f1ba4c0/Mars-train/README.md) · [BIRD](https://bird-bench.github.io/) · [五轮模型](https://huggingface.co/Yanghl0526/Qwen-SQL-7B-bird_5turns_80step) |
| [Mixture-of-Minds · ACL](https://aclanthology.org/2026.acl-long.112/) | 用下游代码的表现筛选上游计划。单独记录没有一个计划通过阈值的题。 | [筛选脚本](https://github.com/Tonyzhou98/mixture-of-minds/blob/bf25c899238078cbb544d14f1e41b1e168e4546b/datasets/plan_agent_grpo_data_generation.py) · [数据目录](https://github.com/Tonyzhou98/mixture-of-minds/tree/bf25c899238078cbb544d14f1e41b1e168e4546b/datasets) |
| [ForeAgent · ACL](https://aclanthology.org/2026.acl-long.182/) | 先预测哪次实验值得执行，再按真实运行结果核对。分开看排序质量和节省的执行时间。 | [配对评估](https://github.com/zjunlp/predict-before-execute/blob/c4d52cf99bd870d830b456ac7c0684aec1aef375/grade/README.md) · [偏好数据](https://huggingface.co/datasets/zjunlp/PredictBeforeExecute)。完整验证需竞赛数据。 |
| [Spreadsheet-RL](https://arxiv.org/abs/2605.22642) | 固定终态工作簿，比较仅判数值与同时核对公式存在性、颜色的结果。 | [代码](https://github.com/Spreadsheet-RL/Spreadsheet-RL/blob/1f482b0d10c36665b9a373682f49819d3f0ffdaa/README.md) · [基础数据](https://huggingface.co/datasets/Spreadsheet-RL/Spreadsheet-RL) · [4B 模型](https://huggingface.co/Spreadsheet-RL/Spreadsheet-RL-4B)。需 Excel 服务。作者另列的 Verified 数据地址本次返回 401。 |
| [HarnessSQL](https://arxiv.org/abs/2610.12274) | 先回放参考查询，留存环境自身无法通过的任务，再制作监督样本并开展强化学习。 | [参考回放](https://github.com/YangHaolin0526/HarnessSQL/blob/1749042ef9c719968a948c5776ead62e4ae7c097/training/rl/scripts/replay_all_oracles.py) · [轨迹转换](https://github.com/YangHaolin0526/HarnessSQL/blob/1749042ef9c719968a948c5776ead62e4ae7c097/trajectories/build_sft_from_dsh.py) · [训练说明](https://github.com/YangHaolin0526/HarnessSQL/blob/1749042ef9c719968a948c5776ead62e4ae7c097/docs/rl.md)。需构建数据库和轨迹。 |

## 工程分享怎样读

- **线上轨迹怎样离线重放？** [AWS × Zuora](https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/) 对查目录等操作回放录制响应，SQL 则在冻结快照上重新执行。文中 1,000 个留出会话用来回放，线上另做影子比较。参照来自原生产 Agent，不能当作人工标注。可结合 [SageMaker 独立 SQL 样例](https://docs.aws.amazon.com/sagemaker/latest/dg/model-customize-mtrl-assets.html) 看任务配置。
- **训练标签错了怎么办？** [Thinking Machines × UIUC × Bridgewater](https://thinkingmachines.ai/news/putting-task-expertise-into-rl/) 先修订问题与参考 SQL，再对奖励增加约束。使用 [ReViSQL 正式拆分](https://github.com/uiuc-kang-lab/ReViSQL/tree/9fac371aa22019e9912dcbd6572e8fe8194d352a/data) 时留意 `bird-verified-` 前缀，避免把核验前的候选集当最终训练集。
- **训练轨迹按什么筛？** [Snowflake PRISM-DS](https://www.snowflake.com/en/blog/engineering/dare-bench-llm-data-science-workflows/) 比较多种保留策略。独立复核时先看[公开子集的规模](https://github.com/Snowflake-Labs/dare-bench/blob/7b9a09889186399ab006f786dc316a718cae1e11/README.md)，再按任务类型比较奖励。
- **同一工具调了很多次怎么办？** [Snowflake HybridResearcher](https://www.snowflake.com/en/blog/engineering/hybridresearcher-deep-research-agents/) 对重复或无效工具调用提前终止，最终结果采用多票判断。建议分开统计正常探索被误停的次数和实际省下的调用量。

另收录[京东智能城市研究院在福州大学的报告通知](https://ccds.fzu.edu.cn/info/1150/11664.htm)，目前只核实到摘要。[分享与会议视频入口](TALKS.md#强化学习与轨迹优化)
