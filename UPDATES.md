# 增量更新记录

[返回总览](README.md) · [论文目录](PAPERS.md) · [机器索引](resources.json) · [收录方法](METHODOLOGY.md) · [项目路线](PROJECT_GUIDE.md)

按批次查看新增资料、条目修订和核验说明。每个资料批次都有固定的网页版链接。条目沿用原始发布、会议场次或版本日期，站点改版也在这里留档。

## 2026-12-25 多智能体协作、任务规划与工具调用

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-agent-coordination#library) · [专题筛选](https://pyramiding.github.io/awesome-data-agents/?topic=coordination#library) · [专题导读](AGENT_COORDINATION.md) · [实测记录](reproductions/agent-coordination.md)

索引从 **410 条增至 425 条**。新增 15 条，另为 14 条已有资料补充标签，含 KDD Cup 赛后分享、MAC-SQL、MapAgent 和数据库工具。网页版批次展示本次涉及的 29 条资料，专题覆盖历次收录的 66 条。

- **6 篇论文。** 回补 NAACL 2025 的 MACT，加入 ACL 2026 的 MATA 与 DataSeer，以及 AV-SQL、UrbanDS 和 AIDABench。除 DataSeer 外均附作者代码与数据或样例入口。外部数据下载权限与完整实验未逐项验证。
- **4 个开源项目。** 京东 JoyDataAgent 对照自主规划与预设流程，AWS Data Explorer 展示并行子图，Deep Insight 展示审批和评测，DBHub 提供参数化工具。按固定提交标注日期和许可。
- **4 篇工程文章与 1 份评测。** 阿里云两篇分别讨论执行校验和追问处理，腾讯云介绍并行检索，Databricks 串联取数与预测。另收录 Analyst Agent 的工具消融结果。

离线复算了两组数据的四次配对比较，并运行了 Databricks 示例中的单个评分函数。两项均未调用模型或云服务。 [程序与统计口径](reproductions/agent-coordination.md)

## 2026-12-25 强化学习、轨迹优化与奖励模型

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-rl-trajectories-rewards#library) · [按机制筛选](https://pyramiding.github.io/awesome-data-agents/?topic=training#library) · [专题导读](AGENT_TRAINING.md) · [可复现实验](reproductions/agent-rewards.md)

按原始日期补录 4 月 2 日至 12 月 22 日的 **18 条**资料，索引从 **392 条增至 410 条**。另为 DataPRM、BIRD-RL、TableMind、CoDA、DeepAnalyze、TOFFEE、RetrySQL、STaR 与 DARE-Bench 共 9 条已有资料补充标签。

- **10 篇论文均附作者代码。** 从 GradeSQL 的终答重排、CAPER 与 Reward-SQL 的过程监督，到多角色训练、表格编辑和实验轨迹优选。附三篇 ACL 主会论文的视频入口。
- **2 个开源实现和 1 个评测环境。** Agent Lightning 示例固定在 v0.x 分支，EnumGRPO 有 SWAN 数据和经验池。DABStep 的托管评测实现另列服务条件。
- **4 篇工程文章和 1 则报告议程。** Zuora 介绍查询回放，ReViSQL 团队核对参考答案，Snowflake 分别讨论分析轨迹筛选和跨工具训练。京东智能城市研究院的报告只核实到摘要。
- **实跑范围。** 核对两份 GradeSQL 训练文件的题组与标签，调用 V-tableR1 固定版本评分函数 12 次。未重新训练模型、运行完整基准或重放企业环境。

## 2026-12-25 自我进化、记忆与错误修复

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-memory-and-repair#library) · [按机制筛选](https://pyramiding.github.io/awesome-data-agents/?topic=learning#library) · [专题导读](AGENT_LEARNING.md) · [离线复算](reproductions/memory-transfer.md)

按主题补录 6 月 4 日至 12 月 21 日的公开资料，保留来源日期。新增 **16 条**，总数从 **376 条增至 392 条**。另为 EvoDS、TabClaw、RetrySQL、LitE-SQL、IntentGuard、Qubot 和 FDABench2 补充标签，批次页可同时查看这 7 条记录。

- **9 篇论文**均附作者代码。SafeQL 和 ErrorLLM 关注当前查询，MERIT 和 Memory Crystallization 关注后续任务，DataCOPE 把多次探索提炼成技能。专题页分别标明输入数据、可复用结果和推理条件。
- **3 个开源项目**分别追踪 Dash 的回归与回滚、DataAgent 的正负经验写入、Mem0 接入分析系统后的用户隔离。**4 份工程与评测资料**覆盖 Google 目录修订、DataCOPE 实践、观远个人记忆设置和 Apex 冻结配置后的新题测试。
- **实跑范围**为作者公开结果的离线统计和本仓独立分库复算。未重新调用模型、执行整套基准或部署这三个项目。

## 2026-12-25 查询校验、执行恢复与经验复用

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-query-verification#library) · [只看这批论文](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-query-verification&type=research#library) · [项目练习](PROJECT_GUIDE.md#从问数到验收)

12 月 19 日至 25 日新增 **9 条**，总数从 **367 条增至 376 条**。另有 **2 个项目**更新版本，沿用原条目。

- **查询怎样才算通过？** [DataEase](https://github.com/dataease/dataease/releases/tag/v3.4.0) 给出编辑器的 SQL 校验流程，[Atlan](https://github.com/atlan-oss/analytics-agent) 追踪计算依据，[dbt Charts](https://www.getdbt.com/blog/dbt-charts-analytics-built-for-ai-agents) 把看板字段引用放进持续集成检查。
- **一次任务结束后还要看什么？** [DataWorks](https://help.aliyun.com/zh/dataworks/user-guide/dataagent-intelligent-goal-task) 用观察窗口验收恢复效果，[GitHub Qubot](https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/) 从多次重试中发现过期知识。更新 [OpenDataAgent v0.9.0](https://github.com/opendata-lab/opendataagent/releases/tag/v0.9.0) 与 [Datasette Agent 0.8a0](https://github.com/datasette/datasette-agent/releases/tag/0.8a0)，分别核对长任务续接和后台工具权限。后者为预发布版。
- **论文与实操。** BridgeSQL 讨论训练样本构造，Pipette 讨论运行时检查。另两篇配有本仓实操，分别用 [独立 SQLite 反例](examples/filter-counterexample.sql) 展示漏掉条件的影响，按作者公开的结果标签 [复算 IntentGuard 的 96 对记录](reproductions/intentguard.md)。未运行模型评测或部署上述项目。

## Data Agent 执行与评测实战

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-18-agent-execution-eval#library) · [专题导读](AGENT_PRACTICE.md)

- **2026-12-18 专题补录**。新增 5 条，资料总数从 **362 条增至 367 条**。DPC、BIRD-INTERACT、NVIDIA 参赛复盘和 Google Codelab 保留来源日期，FDABench2 按 12 月 10 日的预印本日期收录。
- 工程资料覆盖工具执行和运行轨迹，论文覆盖候选 SQL 验证、动态交互恢复与经验复用。作者代码、数据访问和运行条件见各条目。
- 新增虚构图书借阅的 SQLite 样例，实跑了初始数据和新增标签两组查询。大模型和 Agent 策略对照提供实验设计及阅读资料。 [样例 SQL](examples/join-cardinality.sql)

## Data Agent 竞赛与 DataFunTalk 分享

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-01-contests-and-datafun#library)

- **2026-12-01 专题补录**。新增 8 条、更新 2 条，资料总数从 **354 条增至 362 条**。
- **竞赛**。补齐 KDD Cup 的赛规、最终榜单、公开任务和赛后原始讲义。补录天池的 DeepSearch、AFAC 长文档问答与多模态研报，以及首届中文 NL2SQL。读规则时可一并核对样题、评分和数据访问条件。 [KDD 赛后档案](https://dataagent.top/presentations) · [竞赛筛选](https://pyramiding.github.io/awesome-data-agents/?type=evaluation&tag=competition#library)
- **DataFunTalk**。收录同济实验室原始讲义，以及观远直播整理和 Datus 分享图文。网易 DACon 实录沿用原条目，补入专题入口。 [材料导航](TALKS.md#datafuntalk-讲义与图文实录) · [分享筛选](https://pyramiding.github.io/awesome-data-agents/?type=talk&tag=datafuntalk#library)

## 论文筛选与本仓实跑

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-sigmod-vldb-paper-reproduction#library)

- 为 SIGMOD 和 VLDB 的 **17 篇**补齐会议、届次、作者、DOI、数据开放范围和运行条件。新版目录按这些字段检索，复现核验条件随网址分享。 [网页版论文筛选](https://pyramiding.github.io/awesome-data-agents/?type=research&edition=2026#library)
- 实跑 PrepBench 的两个评测输入、AutoDDG 的本地描述生成和 QuWARTS 的文档抽取与查询。记录保留固定版本、环境、命令、实际输出和错误样例。 [本仓实跑记录](PAPERS.md#论文筛选与本仓实跑)

## SIGMOD VLDB 论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-sigmod-vldb#library)

- 补录 **17 篇**，累计 **337 → 354 条**。SIGMOD 2026 8 篇、VLDB 2026 9 篇，含 1 篇演示论文。 [论文目录](PAPERS.md#sigmod-vldb-论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/8cb1865fb1d754edc8f3ac6d1abc6b306d4cb70b)
- **出版状态** 按出版方在线日期记录 PACMMOD 与 PVLDB，保留报告届次。AgentTune 归入 SIGMOD 2026，于 2025-12-05 在线发表。 [SIGMOD 论文名单](https://2026.sigmod.org/sigmod_papers.shtml) · [VLDB 日程与论文](https://vldb.org/2026/program.html)
- **复现条件** ELT-Bench 固定正式论文的工件版本，Abacus 附按论文结果表整理的脚本，AutoDDG 可从作者小样例跑起。OpenSQL 的论文权重未核实到可下载入口。
- **已有条目** 在原条目补入 DeepEye 演示论文和 CIDR 标注纠错研究的 VLDB 扩展版，同时更正 HIPPO 对应的训练脚本路径。

## CIDR EDBT DASFAA 论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-cidr-edbt-dasfaa#library)

- 补录 **11 篇**，累计 **326 → 337 条**。CIDR 2026 4 篇、EDBT 2026 5 篇、DASFAA 2026 与 2025 各 1 篇。 [论文目录](PAPERS.md#cidr-edbt-dasfaa-论文) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/8cb1865fb1d754edc8f3ac6d1abc6b306d4cb70b#cidr-edbt-dasfaa-论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/009b595d942370c0ac0649860fc4607b7e513d76)
- **出版状态** CIDR 采用官方报告日期，EDBT 采用论文集卷期日期，DASFAA 采用 Springer 首次在线出版日期。EDBT 2026 第 1 期于 2025-06-26 出版，DASFAA 2025 的 PET-SQL 于 2026-01-02 上线。
- **复现条件** 逐项给出作者代码、数据和运行入口。CIDR 的标注纠错工件对应后续扩展版，Sentence-to-Model 公开插件对应可运行的工作流，相关条目已注明覆盖范围。

## NAACL EACL COLING 论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-naacl-eacl-coling#library)

- 补录 **15 篇**，累计 **311 → 326 条**。NAACL 2025 4 篇、EACL 2026 6 篇、COLING 2025 5 篇。 [论文目录](PAPERS.md#naacl-eacl-coling-论文) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/009b595d942370c0ac0649860fc4607b7e513d76#naacl-eacl-coling-论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/aa6337b807d45b1aae03e49f3cfc86548b8cecd6)
- **出版状态** NAACL 和 COLING 回查最近已正式出版的 2025 届。EACL 回查 2026 届。发表月份和轨道使用正式论文集。 [NAACL 2025](https://aclanthology.org/events/naacl-2025/) · [EACL 2026](https://aclanthology.org/events/eacl-2026/) · [COLING 2025](https://aclanthology.org/events/coling-2025/)
- **复现条件** PRACTIQ 附从公开 Spider 数据重建样例的流程。MiMoTable 公开工作簿与提示构建脚本，完整模型调用和批量评分须自行接入。ClinSQL 的任务和评测代码可访问，临床原库需独立授权。已核对材料，未逐篇运行实验。

## SIGIR CIKM WSDM 论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-sigir-cikm-wsdm#library)

- 补录 **14 篇**，累计 **297 → 311 条**。SIGIR 5 篇、CIKM 5 篇、WSDM 4 篇。 [论文目录](PAPERS.md#sigir-cikm-wsdm-论文) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/aa6337b807d45b1aae03e49f3cfc86548b8cecd6#sigir-cikm-wsdm-论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/d676fdfc91a27d4a27b1c7d66ba2d7b780fad4db)
- **出版状态** 正式出版日期按 ACM DOI 登记，会期单独记录。根据官方议程标注 Full Research、Resources 与 Demo。
- **复现条件** FollowTable 提供 BM25 基线，FinAuditing 提供真实 XBRL 派生评测，TabgenQA 链接底层 Gradino 数据与独立生成步骤。TimeReasoner 的公开脚本覆盖 ETTh1 示例。核验材料，未逐篇运行实验。

## AAAI IJCAI ICDE 论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-aaai-ijcai-icde#library)

- 补录 **14 篇**，累计 **283 → 297 条**。AAAI 5 篇、IJCAI-ECAI 3 篇、ICDE 6 篇。 [论文目录](PAPERS.md#aaai-ijcai-icde-论文) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/d676fdfc91a27d4a27b1c7d66ba2d7b780fad4db#aaai-ijcai-icde-论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/3ea14f14c3e3c8c98a4f7f68fa06a4214369dc47)
- **出版状态** 使用 AAAI 论文集、IJCAI 官方论文页、ICDE 议程与 DOI 登记。IJCAI 和 ICDE 的出版记录只精确到月，会期单独注明。
- **复现条件** 为每篇核对代码、数据入口和运行说明。IN-VKGE 的运行命令需采用实际发布的数据文件名，Hexgen-Flow 公开的是调度模拟器及轨迹。核验覆盖文档与样例入口，未逐篇执行实验。

## KDD NeurIPS WWW 论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-kdd-neurips-www#library)

- 补录 **10 篇**，累计 **273 → 283 条**。KDD 4 篇、NeurIPS 4 篇、WWW 2 篇。另完善已有的 FDABench 和 M4Bench。 [论文目录](PAPERS.md#kdd-neurips-www-论文) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/3ea14f14c3e3c8c98a4f7f68fa06a4214369dc47#kdd-neurips-www-论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/333876b053039d18dfab8a109ff4a2e359344101)
- **出版状态** KDD 与 WWW 依据正式出版记录和大会轨道。NeurIPS 2026 依据官网海报与公开作者稿，最终论文集尚未核验。
- **复现条件** 代码版本、公开任务和上游数据入口并列标注。MBABench 链接原论文对应的 1.0，公开 ModelOff 子集与需自行获取的赛题分开注明。M4Bench 的公开证据包已脱敏，原始临床数据仍需授权。核验覆盖论文和材料，未逐篇运行实验。

<a name="学术会议论文"></a>

## ICML 等会议

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-academic-conference-papers#library)

- 补录 **12 篇**，累计 **261 → 273 条**。覆盖 ICML、ICLR、ACL、EMNLP、SIGMOD 与 VLDB，并为 DAB、DataCross 补入正式论文集入口。 [论文目录](PAPERS.md#icml-等会议) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/333876b053039d18dfab8a109ff4a2e359344101#学术会议论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/063e58637963be72f8df227573e9f08d935b5aa7)
- **会议出处** 使用 PMLR、ACL Anthology、ICLR 论文集、PVLDB 与大会正式议程。记录主会、Findings、Industry 和 Demo 轨道，以及在线出版与会期差异。
- **复现入口** 包括固定代码、公开数据或样例。作者需另行授权的数据和工具配置已在导读注明，结果按论文各自的实验设置理解。

## 附代码与数据的论文

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-papers-with-code-and-data#library)

- 补录 **7 篇**，累计 **254 → 261 条**。每篇提供论文、作者代码、数据材料和一个复现起点。 [论文目录](PAPERS.md#附代码与数据的论文) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/063e58637963be72f8df227573e9f08d935b5aa7#附代码与数据的论文) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/6437026ec39b81c59cf0f897d6796bc7a0abfc89)
- **发布范围** GDP.xlsx 提供评测代码与 3 道公开样例。DSAgentBench 提供任务配置与数据源清单，部分输入需另行获取。LongDS-Bench 标注 Full、Lite 和竞赛数据条款。 [GDP.xlsx 数据卡](https://huggingface.co/datasets/surgeai/GDP.xlsx) · [LongDS 数据卡](https://huggingface.co/datasets/zjunlp/LongDS)
- **证据范围** 核验论文原页、代码说明和公开数据页。原文中的指标来自各自的运行环境与任务集，本轮核验止于文档与样例材料。

## 11 月论文补录

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-november-data-agent-papers#library)

- **补入 8 篇** 公开论文，累计 **246 → 254 条**，均以 arXiv 首次提交日（UTC）为准。KDD Cup 设计空间论文另附 11 月 26 日的修订版。 [论文目录](PAPERS.md#11-月论文补录) · [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/6437026ec39b81c59cf0f897d6796bc7a0abfc89#11-月论文补录) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/414d75f3cc0ee804fc88e930349dd5bb555f8edc)
- **评测设计** DSArena 看开放式报告的用户偏好，DataTrace 对照根因与证据检查，BuySideFlow 追踪时点与数据版本。 [DSArena](https://arxiv.org/abs/2611.36888) · [DataTrace](https://arxiv.org/abs/2611.18926) · [BuySideFlow](https://arxiv.org/abs/2611.12966)
- **核验范围** 包括 arXiv 原始页面、方法与实验限制，以及可访问的作者配套资料。论文结果按各自的题集、模型和环境记录。

## 11 月工程落地与开源实现补录

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-november-implementation-backfill#library)

- **回查窗口** 2026-11-01 至 2026-11-30（上海时间）。补入 11 条此前漏收的资料，累计 **235 → 246 条**。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/414d75f3cc0ee804fc88e930349dd5bb555f8edc#11-月工程落地与开源实现补录) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/3d675e4b76553241d3eff0b4184e46a401fbe3eb)
- **工程材料** 4 条公开分享，3 篇技术案例或教程，4 个开源实现。 [公开分享导航](TALKS.md#11-月工程分享补录) · [固定版本启动路线](PROJECT_GUIDE.md#11-月专题补录的启动路线)
- **核验范围** 记录实录、回放与案例整理的实际入口。开源项目核验发行记录、许可证、源码启动方式和样例，版本与场次日期沿用原始材料。

## 2026-11-30：同日增量与入口复核

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-same-day-material-and-license-review#library)

- 从上海时间 14:07:43 的提交接着查，复核国内外公开分享、会后材料和项目的官方发布记录。可确认新增 **0 条**，目录共 **235 条**。成都和杭州两场仍可核验到活动议程。 [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/b327019950e81c56b820c6b1b714d2df633787f9)
- MotherDuck 官网实录直连返回 502，资料主链接调整为官方视频。已核对官方频道及标题，起播受当前环境的登录验证限制。 [官方视频](https://www.youtube.com/watch?v=Z7zt59iJz9g)
- SLayer 固定到 2.1.0 的 MIT 许可证原文，并补入 PyPI 安装包、Python 3.11+ 环境与时区验收路线。 [许可证](https://raw.githubusercontent.com/MotleyAI/slayer/v2.1.0/LICENSE) · [发布包](https://pypi.org/project/motley-slayer/2.1.0/)

## 2026-11-30：可跟做的工程分享与开源实现

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-30-implementation-and-hands-on#library)

- **新增 11 条**，累计 **224 → 235 条**。覆盖 11 月 26–30 日的 7 条，以原始日期补录 4 条；更新 Datus Agent 与 nao 两个已有项目。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/3d675e4b76553241d3eff0b4184e46a401fbe3eb#2026-11-30可跟做的工程分享与开源实现) · [上一版](https://github.com/Pyramiding/awesome-data-agents/tree/f3f7e1e09a3805d9f7458513e964f2cc1931b312)
- **实现材料** 收录固定版本的启动说明、设计、许可证和可核对的演示步骤。项目中的部署和验收结果按作者报告记载。 [项目启动路线](PROJECT_GUIDE.md#本轮可跟做的实现)
- **公开分享** 核对 MotherDuck 文字实录、PyData 官方回放入口和 DynUG 完整讲义。成都活动目前复核到议程。 [分享导航](TALKS.md#11-月-30-日补录的实录回放与讲义)
- **跟做检查。** DataWorks 教程可逐节点检查 OSS 增量、向量索引和样例验收。OpenDataAgent 可从 Compose 启动追到 Pi 工具沙箱、SSE 和报表持久化。SLayer 可从 MCP 启动检查 SQL 编译与时区边界。 [DataWorks 教程](https://developer.aliyun.com/article/1791753) · [OpenDataAgent](https://github.com/opendata-lab/opendataagent) · [SLayer 文档](https://docs.motley.ai/slayer/)

## 2026-11-25：增量更新

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-25-engineering-and-project-docs#library)

- **检索窗口** 接续 11 月 21 日的资料快照，覆盖 11 月 22 日至 25 日（上海时间），并回查 11 月 21 日。BIRD-FanOut 预印本保留 arXiv 的 11 月 21 日 UTC 日期，对应上海时间 11 月 22 日。 [上一版快照](https://github.com/Pyramiding/awesome-data-agents/tree/b7a040e0c026016ee8f7d69cd8742ae8498728cf)
- **新增 8 条**，累计 **216 → 224 条**，包括 3 篇工程与场景文章、3 份项目文档和 2 条评测资料。文档中的用例与帮助页随主条目收录。 [当日快照](https://github.com/Pyramiding/awesome-data-agents/tree/f3f7e1e09a3805d9f7458513e964f2cc1931b312#2026-11-25增量更新)
- **证据范围** 本轮核验的新增资料均为文字材料。原文演示按样例验收记录，预印本结论限于论文的题集和设置。
- **验收切入点。** 工作流检查审批、依赖和增量刷新。分析结果检查指标粒度、时间窗口和样例对账。Agent 执行还要记录失败修正的调用上限，以及每个问题触发的实际查询数。 [Genie Migrate](https://docs.databricks.com/aws/en/migration/genie-migrate/convert) · [ClickHouse 查询负载](https://clickhouse.com/blog/your-agents-dont-care-that-youre-a-batch-shop) · [只读 SQL 轨迹测试](https://www.ozercemkelahmet.com/articles/tutorial-sql-data-agent-langchain-tests)

## 2026-11-22：数据智能体团体标准征求意见稿

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-22-isc-consultation-draft#library)

- **定向补录 1 条**，累计 **215 → 216 条**，归入评测与验收参考。新增《人工智能数据智能体 总体要求》（征求意见稿）的官方 PDF 和征求意见通知，沿用 11 月 4 日通知日期与 11 月 21 日资料截止。 [协会征求意见通知](https://www.isc.org.cn/article/30968611055464448.html)
- **证据边界** 明确区分团体标准征求意见稿、正式生效标准与 8 月的《数据智能体研究报告（2026）》。本次只核对此稿及其官方通知，未重新审查全库，也未进行产品符合性测试。
- **阅读重点** 数据任务闭环、恢复与重复操作、结果溯源、授权边界及人工干预。意见时限保留官方通知原文“12月3日前”；仓库收录不表示已向协会提交反馈。

## 2026-11-21：海外工程专题补录

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-international-engineering-enrichment#library)

- **新增 13 条**，累计 **202 → 215 条**，包括 3 条公开分享、5 篇工程实践、1 篇评测和 4 份项目文档。专题使用原始日期。
- **分享材料** 核验 Thales 和 AskPorto 的完整逐字稿及视频入口，补入 Recruit 的 dbt Summit 回放入口。 [分享导航](TALKS.md#海外工程分享)
- **项目文档** 包括文件索引与用户权限、工具审批、版本发布及评测。 [项目路线](PROJECT_GUIDE.md#海外项目文档阅读路线) · [网页版英文资料](https://pyramiding.github.io/awesome-data-agents/?lang=en#library)
- **查询与版本验收。** 比较用户身份、选表证据、查询日志与拒绝原因，再用相同题集比较候选版本和现网基线。 [Notion Data Scout](https://www.notion.com/blog/how-we-built-a-personal-data-scientist-for-every-notion-employee) · [incident.io 查询工具](https://incident.io/blog/agentic-data-analyst-pt-i) · [Snowflake 版本评测](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/agent-evaluations)

## 2026-11-21：国内工程专题补录

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-china-engineering-enrichment#library)

- **新增 10 条**，累计 **192 → 202 条**，包括 3 条分享材料、2 篇工程实践和 5 份项目文档。原始日期、资料截止日及上轮增量记录均保留。
- **公开材料** 核对了网易智企实录、AskTable 讲者整理稿，以及镜舟官方分场回放入口。镜舟讲义有表单，完整播放待核验。 [分享导航](TALKS.md#国内工程分享)
- **项目文档** 按部署与权限、语义建模、查询与评测组织阅读路线。 [项目路线](PROJECT_GUIDE.md#国内项目文档阅读路线) · [网页版中文资料](https://pyramiding.github.io/awesome-data-agents/?lang=zh#library)
- **权限与指标验收。** 用冷表下线建议和岗位 Agent 检查谁有权提出、复核及执行变更，再用采购或销售指标核对语义定义、权限身份、SQL 与结果。 [网易智企实录](https://www.cnblogs.com/163yun/articles/23555859) · [孩子王案例](https://xie.infoq.cn/article/b55fdb7eca9006e2538557af0) · [金山云问数链路](https://docs.ksyun.com/documents/46113?type=3)

## 2026-11-21：公开分享、技术博客与项目文档

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-sharing-and-project-docs#library)

- **检索窗口** 接续 11 月 20 日上午的版本，回查 11 月 20 日资料并核验至 11 月 21 日（Asia/Shanghai）。只标注日期的页面沿用原日期。 [上一版快照](https://github.com/Pyramiding/awesome-data-agents/tree/4ea37e8a2c06bb1f7b9cfd6ca7f83ecfb24795d5)
- **新增 8 条**，累计 **184 → 192 条**。包括 3 篇架构与实践、2 份项目文档或版本说明、2 条公开分享资料与 1 篇评测。配套文档随主资料收录。
- **分享材料** 包括 OpenAI 的三集官方视频，以及 AskTable 等主办方公布的成都活动议程。三集演示合为一条记录，活动计划在 11 月 27 日举行。 [公开分享导航](TALKS.md#11-月-20-日新增的视频与议程)
- **权限回归。** 让两个权限不同的账号问同一问题，比较数据域、可见行列和实际 SQL。接入外部工具后再核对工具级开关与授权身份。 [JimuChatBI 权限配置](https://help.jimureport.com/chat2bi/role/) · [Genie MCP 接入](https://docs.databricks.com/gcp/en/genie-agents/external-tools)
- **数据回归。** 用同一套合成数据复查重复记录、指标冲突与证据不足时的拒答。管道迁移再核对行数、扫描量与重跑范围。 [Google 合成评测](https://cloud.google.com/blog/products/data-analytics/a-data-simulator-to-test-agents) · [Vodafone 迁移实践](https://cloud.google.com/blog/products/data-analytics/vodafone-cuts-data-pipeline-costs-30-via-data-engineeringagent)

## 2026-11-20：技术博客与公开分享

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-20-technical-articles-and-talks#library)

- **检索窗口** 为 2026-11-07 至 2026-11-20（Asia/Shanghai），接续 [上一版快照](https://github.com/Pyramiding/awesome-data-agents/tree/91e539ddd4f44fa99fc29cac09f6fa1f37d4aa56)。
- **新增 16 条**，包括 6 篇架构与实践、6 篇评测与验收、4 条公开分享资料，累计 **168 → 184 条**。每条都补充原始日期依据、中文导读及证据边界。配套视频、评测和大会总览随主记录收录。
- 两篇复盘按文章发出日收录，Stockholm Summit 在 10 月 14 日举行，Apache Doris Summit 在 10 月 21 至 22 日举行。Databricks 回放条目沿用主办方公布的美洲首场日期。COSCon'26 有场次和提纲，当前仍待讲义、实录或回放核验。 [分享材料与日期](TALKS.md#11-月新增的复盘回放入口与议程)
- **评测对照** 聚焦可借鉴的实验设计。Atlan 固定数据快照与标准答案，Onehouse 比较原始数据探索与预设语义路由，Data Crafters 则按关系追踪与聚合题型拆分结果。各自结论的适用范围见对应条目。 [Atlan](https://atlan.com/frontier/essays/a-context-bench-for-analytics-agents/) · [Onehouse](https://www.onehouse.ai/blog/announcing-onehouse-semantic-layer) · [Data Crafters](https://datacrafters.io/ontology-powered-data-agents-in-microsoft-fabric-a-step-up-from-semantic-models/)
- **取数与日志边界。** 正泰集团案例按用户授权取数，在临时 DuckDB 中继续分析。结合 BigQuery 和 Looker 的观测文档，可分别验收数据可见范围、轨迹内容和日志权限。 [Doris Summit 复盘](https://www.selectdb.com/blog/chint-selectdb-ai-agent-vector-search-practice) · [BigQuery 与 Looker 观测说明](https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker)

## 2026-11-07：检索优先的资料工作台

- 参考 Linear 的信息层级、Raycast Store 的检索与分组方式、Mintlify 的文档导航，缩短首页展示区，统一工具栏、资料视图和结果区。参考链接与实现取舍见 [网页版维护](WEB.md#设计参考与取舍2026-11-07)。
- 增加 `Ctrl/Cmd + K` 全站搜索，支持相关度排序、键盘选择、空结果恢复及转入资料库查看全部匹配结果；全站搜索与当前范围筛选相互独立。
- 新增“全部资料 / 本轮补录 / 我的收藏 / 最近浏览”视图，技术标签筛选与手机筛选抽屉。最近浏览只记录当前浏览器打开过的导读，最多保存 30 条。
- 阅读窗口增加标准/大字号与相关资料入口，依据共同技术标签或同一发布机构说明关联；保留原有证据、日期、许可范围、连续阅读和焦点恢复。
- 扩充检索排序、浏览历史、关联资料和桌面/手机关键路径检查。本轮更新页面交互，索引仍为 **168 条**，资料截止日仍为 **2026-11-06**。

## 2026-11-06：六个项目证据复核与自动校验

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-06-project-evidence#library)

- **范围：** 对 WrenAI、DB-GPT、MCP Toolbox for Databases、Data Formulator、Jupyter AI 与 Vanna 六个既有条目，复查官方 release、仓库归档状态、根许可证和固定提交技术文档。总数仍为 **168**，未删除旧材料，未将支持链接算作新项目；资料截止更新至 11 月 6 日，不表示其余条目已全量重验。
- **版本：** MCP Toolbox 增补 [v1.16.0](https://github.com/googleapis/mcp-toolbox/releases/tag/v1.16.0)，UTC 发布时间为 11 月 5 日 19:56:15，上海时间为 11 月 6 日 03:56:15。保留 v1.15.0 历史。Data Formulator 保留稳定 0.7.0，并单列 [0.8b1 beta](https://github.com/microsoft/data-formulator/releases/tag/0.8b1)；其 GitHub prerelease=false 不能覆盖发布正文的 beta 标记。
- **证据纠偏：** Vanna 的 LegacyVannaAdapter 不能利用行级安全；MCP Toolbox 通用 BigQuery SQL 工具默认可写且定位有人监督的开发用途，protected 仍允许已验证的会话临时写入。DB-GPT 的只读 SQL / 前 50 行显示不能外推到其他工具或完整结果；Jupyter AI 的 Notebook 操作不等于任意磁盘修改自动同步；WrenAI 的许可按路径和发布包 manifest 确认。
- **可追溯性：** 已读许可证和关键技术文档固定至 commit；各条目的核验日期为 11 月 6 日，并说明核验范围。发布版本、main 文档快照与实际运行验收明确区分；没有部署这些项目或复现其基准。
- **自动检查：** 新增索引结构校验、反例单元测试、GitHub Actions 与桌面/手机 Chromium 关键路径测试。检查真实日期、嵌套证据 URL、许可证/日期证据配对、更新历史引用和计数、README 总数/分类/截止日；浏览器测试覆盖筛选、阅读、前进后退、收藏、存储和加载失败恢复等路径。静态校验不代替原文事实核验，手机模拟不代替真机验收。
- **交互维护：** 关闭阅读器时恢复到当前仍存在的标题或结果区；纯证据更新后“本轮补录”继续保留最近的新增批次。详情展示核验范围和预览版标记。

## 2026-11-05：网页分类与阅读体验改版

- 采用深色科技界面、原创系统关系示意与浅色阅读主题，重新安排字号、对比度、留白和手机操作区。
- 保留六种资料类型，新增六个工程主题，支持主题、类型、语言、状态和技术标签交叉筛选；分类数量随当前范围变化，同一资料可属于多个主题。
- 新增卡片/列表切换、关键词高亮、详情目录、按筛选顺序连续阅读、窗口内收藏和键盘切换；主题与视图偏好保存在当前浏览器，分享链接保留筛选与资料位置。
- 本轮为前端体验改版，资料仍为 **168 条**，来源、公开状态、原始日期与资料截止日不变。网页维护方式见 [WEB.md](WEB.md)。

## 2026-11-05：网页版

- 新增 [GitHub Pages 网页版](https://pyramiding.github.io/awesome-data-agents/)，支持搜索、分类/语言/状态/主题筛选、日期与收录时间排序、条目详情、分享链接和当前浏览器收藏。
- 页面从现有索引与 README 导读读取资料，保留原始来源、日期依据、公开状态、许可和使用边界；资料仍为 **168 条**，截止日不变。
- 补充手机布局、键盘操作、加载失败与无结果状态，保留四条阅读路线和完整系统参考图。维护与预览方法见 [WEB.md](WEB.md)。

## 2026-11-05：项目技术文档与公开分享扩充

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-05-project-docs-talks#library)

- **范围：** 专题补录 2026 年资料，接续 [上一版 156 条快照](https://github.com/Pyramiding/awesome-data-agents/tree/e6686da961fbf417c15d342ee3d29f97c6abab61)。这轮不是“上次上传后的新发布”检索，资料截止日仍为 11 月 5 日。
- **新增：** 12 条，包含 5 篇架构实践、3 份持续文档、3 条分享入口与 1 个公开实现，累计 **156 → 168 条**。
- **补齐项目路线：** Spring AI Alibaba DataAgent、DB-GPT、WrenAI、DataHub Analytics Agent、Google Data Agent Kit，共 5 个已有条目；文档与支持链接不再重复计数为新项目。
- **阅读体验：** 新增 [公开分享导航](TALKS.md)，在 [项目资料路线](PROJECT_GUIDE.md)加入 4 条动手路线、6 个重点项目入口及后续扩展优先级；README 给出主题判断和本轮明细。
- **验证：** 索引、计数、去重、文内导航和改动范围检查通过；59 个新增/关联链接中，56 个完整请求正常、1 个大 PDF 响应头正常，2 个旧分享入口直接访问受限但经原站页面读取确认，访问说明已写入分享导航。
- **配置与实际约束。** 核对 API Key 是否由后端校验，再分别验证 MCP 工具身份和数据服务授权。报告中的检查提醒与运行时门禁也应分别验收。 [Spring AI Alibaba 高级文档](https://github.com/spring-ai-alibaba/DataAgent/blob/main/docs/ADVANCED_FEATURES.md) · [Google MCP 文档](https://docs.cloud.google.com/data-agent-kit/use-mcp-servers) · [三个分析 Harness 讲义](https://www.insightextractor.com/p/session-slide-and-recording-build)

### 本轮资料结构

| 类别 | 补入内容 | 证据边界 |
|---|---|---|
| 中文工程实践 | 衡石多轮问数，火山引擎 3.21 系列文档与培训页，SQLBot | 以官网原文、文档日期和公开 release 为准；视频页面与完整播放分开记录，SQLBot 标明附加许可条件 |
| 国际架构与文档 | DataHub Context Kit / SecuPi，AWS 多模态编排 / AtScale，Google MCP，Databricks API | 分清上下文与授权、查询与管理接口、联邦查询与预先汇集数据；教程未在本仓部署或压测 |
| 可读公开分享 | Paras Doshi 的 7 项分析检查与 3 个分析 Harness | 分别核验 18 页、15 页 PDF；页面提到的录像未单独核验，不将教学数字当项目实测 |

一手链接与原始日期可从本节批次入口或机器索引查看。AWS 系列前篇和对照方案作为支持材料，不因链接多就增加独立条目数。

### 已有项目的文档与日期证据

| 原条目 | 本轮补充 | 日期 / 版本处理 |
|---|---|---|
| Spring AI Alibaba DataAgent | 架构、快速开始、三类知识与高级功能；指出 API Key 后端校验缺口 | 原索引 09-20 更新日期未附证据，改用 [1.0.0-rc7 · 07-29](https://github.com/spring-ai-alibaba/DataAgent/releases/tag/1.0.0-rc7)；RC 名称与 main 文档分开说明 |
| DB-GPT | 分析规划、分层上下文压缩、工具快照与只读 SQL 契约 | 保留 [v0.8.2 · 08-26](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.2)；文档站超时，改链可读的官方仓库原稿 |
| WrenAI | 架构、MDL、知识源与记忆索引；评测开发状态与许可路径 | 保留既有 release 历史；main 文档和不同发行组件不能视为同一版本 |
| DataHub Analytics Agent | 启动/合成演示、上下文接入与写回边界 | 用 [v0.4.0 · 07-29](https://github.com/datahub-project/analytics-agent/releases/tag/v0.4.0)替代较弱的仓库创建时间证据 |
| Google Data Agent Kit | 安装、MCP 授权、Codelab 与数据应用技术指南 | 用 [1.2.0 · 10-30](https://github.com/GoogleCloudPlatform/data-agent-kit-plugin/releases/tag/1.2.0)替代仓库创建时间；不是本日新版本 |

### 没有扩大结论

- 本轮核验文档与材料，没有执行教程中的云资源创建、模型调用、项目安装或基准评测；项目路线中的产物是建议的验收项。
- 讲义中的提醒 hook 不等于强制门禁，写下失效条件不等于系统已实现自动失效；Agent 自述“已检查”也不等于留下了独立执行证据。
- 无可核验 2026 实质更新的候选项目未强行归为今年新项目；普通提交、近期抓取和新转载不等于新发布。
- 此前 `agenda` 记录继续保留原状态，本轮新增分享导航不表示所有大会录像/PPT 均已公开。

## 2026-11-05

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-05-incremental#library)

- **检索窗口：** 2026-11-03—2026-11-05，接续 11 月 2 日资料截止日；在保留新导航、贡献入口与许可说明的 [当前版本](https://github.com/Pyramiding/awesome-data-agents/tree/0334da5b7a7df8369bd4b2c820f7792addc7e02c)上更新。
- **新增：** 6 条，包含 5 篇架构实践与 1 篇研究。
- **原记录更新：** 3 个项目、4 个 release；另校正 1 处 DataWorks 中英文文档状态，不重复增加条目。
- **复查范围：** 31 个已收录公开实现的近期 release；对本轮更新的 3 个项目重新核对许可证与未归档状态。会议议程沿用 11 月 2 日材料核验结果，本轮未宣称新增回放或幻灯片。
- **累计：** 150 → **156 条**；`refresh_history` 分别记录新增、版本更新与勘误 ID。
- **验证：** 索引、计数、去重与文内导航检查通过；27 个新增或关联链接中，26 个直接访问正常，OceanBase 对自动请求限流，已另行读取官网正文核实。

### 新增资料

| 原始日期 | 资料 | 值得复用的机制与边界 |
|---|---|---|
| 11-03 | [Snowflake Engineering：Meaning Before Metrics](https://www.snowflake.com/en/blog/engineering/business-ontology-context/) | 域限定概念、类型化关系、steward 审批与版本生效；定义与计算分工明确。Business Ontology 当前 private preview，public preview soon。 |
| 11-03 | [Snowflake CoCo：Cloud Agents 与 Automations](https://www.snowflake.com/en/blog/snowflake-coco-cloud-agents-automations/) | 沙箱长任务、Git/PR 交付、以创建者身份运行的自动化及逐次审计；Memory、MCP Gateway Tools 和动态模型路由为 public preview。 |
| 11-03 | [Snowflake：Governed Business Context and AI Security](https://www.snowflake.com/en/blog/ai-agents-governance-ai-security-cost-control/) | Gateway 集中策略，工具调用按最终用户身份在执行前授权；Gateway/Tools 为 public preview，Cortex Sandboxes 为 private preview。 |
| 11-03 | [VidUEU-Agent](https://arxiv.org/abs/2611.04418) | 视频到指令数据的四阶段整理，再用下游训练反馈调整分布；属于多模态训练数据研究，非企业 BI 框架。 |
| 11-04 | [衡石：从问数到分析资产](https://www.hengshi.com/blog/hengshi-data-agent-tasks-analytics-assets.html) | 语义指标、查询与看板创作连接交付；恢复前检查已有资产，区分计算、页面操作与保存完成。销售分析是设计示例。 |
| 11-04 | [OceanBase：Ontology-Driven Enterprise Data Agents](https://en.oceanbase.com/blog/ontology-driven-enterprise-data-agents) | 业务对象到指标的渐进探索，场景草稿经专家与真实问题校验；关系、贡献分析与因果判断分开。页面另标 11-05 更新，仍按首次发表日期计数。 |

Snowflake 三篇分别覆盖**定义治理、任务运行时、动作控制面**，具有不同可复用机制；同日的综合发布汇总不再重复收录。VidUEU-Agent 按 arXiv v1 的 **2026-11-03T07:02:55Z** 收录，本轮没有另增未经许可核验的实现或数据集。

### 已有项目：更新原 ID

| 条目 | 本轮证据 | 主要变化与采用前检查 |
|---|---|---|
| Altimate Code | [v0.12.9 · 11-04 UTC](https://github.com/AltimateAI/altimate-code/releases/tag/v0.12.9) | model-free tool CLI/MCP、结构化 dbt 血缘与工作区规则提案/Owner 审查；分析角色在配置授权下仍须拒绝写工具。MIT。 |
| nao | [v0.3.32 · 11-03](https://github.com/getnao/nao/releases/tag/v0.3.32) → [v0.3.33 · 11-03](https://github.com/getnao/nao/releases/tag/v0.3.33) | 实验性 codemode 替换旧 Python interpreter，语义查询刷新时重编译，增加 GitHub Enterprise Server 接入；保留根 Apache-2.0 与 Enterprise 标记文件的商业条款区分。 |
| dbt MCP Server | [v2.10.1 · 11-03](https://github.com/dbt-labs/dbt-mcp/releases/tag/v2.10.1) | job/run 访问描述采用 Owner 目标和共享列举策略，授权宿主需处理 `JOBS_LISTING`、`RUNS_LISTING`；仅移除未使用的全文助手，文档搜索和单页读取仍在。Apache-2.0。 |

Altimate Code 的 `published_at` 为 **2026-11-04T23:16:13Z**，在 Asia/Shanghai 已是 11 月 5 日；索引保留来源 UTC 日期和完整时间。dbt MCP 的 release 标题写 11 月 2 日，实际 `published_at` 为 **2026-11-03T16:45:17Z**，本轮按公开 release 时间归入窗口。

### 文档勘误与未扩大收录的内容

- [DataWorks 英文简介](https://www.alibabacloud.com/help/en/dataworks/user-guide/new-data-agent)在 11 月 5 日重开时已显示 **Oct 29, 2026**，并包含八层架构。更新上轮“英文仍为 10 月 9 日”的观察记录；主条目日期仍是 10 月 29 日，不计为本轮新文档。下方 11 月 2 日记录保留当时核验状态。
- 衡石《让多轮问数保持口径一致》的转载页标注 11 月 3 日，但官网原文为 **11 月 2 日**，因此没有按转载日期计入窗口。相同规则也适用于新出现的旧产品发布译文。
- 不把大会已举办、预告页或可访问的演示应用直接视为新发布的完整分享材料；不把项目日常提交自动计为实质版本更新。
- 预览产品的公开文章标记为 `published`，只表示文章可读。产品的 private/public preview 状态另行说明，不据此宣称生产可用或所有能力均已 GA。

## 2026-11-02

[查看网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-02-incremental#library)

- **检索窗口：** 2026-10-23—2026-11-02，接续 [2026-10-22 快照](https://github.com/Pyramiding/awesome-data-agents/tree/228d833f557175f3ce06242c413f532df59c52d9)。
- **新增：** 17 条，包含 7 条架构实践、3 条评测、2 条分享/复盘、3 篇研究、2 份持续文档。
- **原记录更新：** 6 个项目与 1 份产品文档，不重复增加项目数量。
- **材料复查：** 7 条会议议程保留 `agenda`，不把“已举办”写成“已有可读录像/PPT”。
- **累计：** 133 → **150 条**；机器索引中的 `refresh_history` 保留本轮新增、更新与议程复查 ID。

### 新增资料

| 原始日期 | 资料 | 类型 |
|---|---|---|
| 10-23 | [Keyhole：数据工程 Harness 参考架构](https://keyholesoftware.com/agentic-harness/) | 架构 |
| 10-23 | [KX：MCP qSQL Suggester 与验证链](https://kx.com/blog/natural-language-to-qsql-mcp-suggester/) | 架构 |
| 10-23 更新 | [Atlan：The FDE Playbook for Analytics Agents](https://analytics-playbook.atlan.com/) | 持续文档 |
| 10-23 | [AdaPRA：自适应过程检查准则](https://arxiv.org/abs/2610.33245) | 研究 |
| 10-25 | [CaliMem：校准记忆与数据整理搜索](https://arxiv.org/abs/2610.34500) | 研究 |
| 10-27 | [M4Bench：EHR 数据派生任务与规格完整性](https://arxiv.org/abs/2610.37459) | 研究 |
| 10-27 | [Data–Marc：动态参考查询与 SDK 评测](https://data-marc.com/2026/10/27/can-you-trust-your-fabric-data-agent-programmatically-testing-accuracy-and-determinism/) | 评测 |
| 10-27 | [ClickHouse：Jev 表排序与失败归因](https://clickhouse.com/blog/agentic-analytics-benchmark-jev) | 评测 |
| 10-27 | [Hex 4.0：依赖 DAG、血缘与执行器](https://hex.tech/blog/introducing-hex-4-0/) | 架构 |
| 10-27 | [云器 DACon：知识与本体会后复盘](https://www.yunqi.tech/resource/blogs/dacon-ai-lakehouse) | 公开复盘 |
| 10-28 | [DOSI：可执行业务上下文](https://datus.ai/blog/datus-dosi-executable-business-context/) | 架构 |
| 10-28 | [Atlan Context Conference：分析 Agent 蓝图](https://atlan.com/context-conference/post-ai-data-stack/) | 视频与逐字稿 |
| 10-29 | [Cube：Data Model Factory](https://cube.dev/blog/data-modeling-is-becoming-system-design) | 架构 |
| 10-29 | [Michael Peña：准确率是分布，而非单个数字](https://michaeljohnpena.com/blog/2026-10-29-fabric-data-agent-determinism-real-nem-data/) | 评测 |
| 10-29 | [MotherDuck：Dive Apps 与 Python Flights](https://motherduck.com/blog/dive-apps-superpowers-for-ai-builders/) | 架构 |
| 10-29 | [云器：Semantic View 与可信上下文](https://www.yunqi.tech/resource/blogs/semantic-view-ai-agent) | 架构 |
| 10-30 发布 | [Hex：Governed mode](https://learn.hex.tech/docs/agent-management/governed-mode) | 持续文档 |

Atlan 手册按 [V4.0 的 10 月 23 日实质更新](https://github.com/atlanai/analytics-playbook/blob/main/CHANGELOG.md)收录；其最早版本在 9 月，不用新建代码托管空间的时间冒充首次发布。论文日期沿用 arXiv 的 submitted 日期，完整 UTC 时间保存在索引中。

### 已有项目与文档：更新原 ID

| 条目 | 本轮证据 | 主要变化与边界 |
|---|---|---|
| Altimate Code | [v0.12.8 · 10-23](https://github.com/AltimateAI/altimate-code/releases/tag/v0.12.8) | 列值画像、工作区记忆/Skills、工具失败反馈与 fail-closed 检查；未把同版本已移除工具列为可用能力。 |
| MCP Toolbox for Databases | [v1.15.0 · 10-23](https://github.com/googleapis/mcp-toolbox/releases/tag/v1.15.0) | 数据 Agent 管理工具、Looker query_id、认证检查；管理写操作需独立授权。 |
| Datus Agent | [v0.4.4 · 10-28](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.4) | OntologyAnalyst、执行适配器及超时/工具隔离；等待超时不保证远端查询已终止。 |
| dbt MCP Server | [v2.9.0 · 10-27](https://github.com/dbt-labs/dbt-mcp/releases/tag/v2.9.0) → [v2.10.0 · 10-30](https://github.com/dbt-labs/dbt-mcp/releases/tag/v2.10.0) | Mesh 发现、子进程超时处理与环境级授权；仍是工具服务。 |
| WrenAI | [wren-v0.17.0 · 10-27](https://github.com/Canner/WrenAI/releases/tag/wren-v0.17.0) → [0.17.1 · 10-30](https://github.com/Canner/WrenAI/releases/tag/wren-v0.17.1) | Ossie/OpenMetadata 互操作与兼容修复；版本和许可按组件区分。 |
| nao | [v0.3.29 · 10-25](https://github.com/getnao/nao/releases/tag/v0.3.29) → [0.3.30 · 10-28](https://github.com/getnao/nao/releases/tag/v0.3.30) → [0.3.31 · 10-30](https://github.com/getnao/nao/releases/tag/v0.3.31) | 分组 Skills、查询边界与接入/评测改进；根许可证改为 Apache-2.0，但 Enterprise 标记文件仍受商业条款约束。 |
| DataWorks Data Agent | [中文简介 · 10-29](https://help.aliyun.com/zh/dataworks/user-guide/new-data-agent) | 八层架构、Context Graph、企业管控与工作流；[英文旧页](https://www.alibabacloud.com/help/en/dataworks/user-guide/new-data-agent)仍为 10-09。 |

Toolbox 的 changelog 写 10-22，但 release 的 `published_at` 为 **2026-10-23T00:14:18Z**；Wren 0.17.0 的 changelog 写 10-23，release 实际于 **10-27** 发布。本轮以可核验的公开 release 时间为准，索引保留差异。

### 没有自动升级或扩大结论

- QCon 上海与 DACon 北京已结束。已确认的议题大纲继续保留；PPT 汇总入口本轮无法核验具体文件，扫码领取也不等于已验证可直接阅读的完整材料。云器官方复盘作为独立新文，不代表整场大会的材料均已公开。
- Hex 4.0 发布时仍为 private beta；Governed mode 是来源引导，不是硬权限边界。
- ClickHouse 的表排序组件指标与端到端准确率分开陈述；M4Bench 的部分一致性 reward 与严格全通过率分开陈述。
- AdaPRA 的实现可核验，但不能声称所有运行轨迹已公开；CaliMem 的匿名代码工件与许可证本轮未独立核实，因此只增加论文，不另增加“已核验开源项目”。
- 未把旧文章的新抓取时间、无技术细节的发布新闻，或没有合格新 release 的项目日常提交算作新增。
