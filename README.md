# Awesome Data Agents · 2026

**[浏览资料库 →](https://pyramiding.github.io/awesome-data-agents/)** · [项目指南](PROJECT_GUIDE.md) · [论文目录](PAPERS.md) · [竞赛](#竞赛与赛后方案) · [讲义与实录](TALKS.md) · [更新记录](UPDATES.md)

面向 Data Agent 设计、选型和评测的公开资料索引。从作者、项目和大会的一手资料了解系统如何理解业务口径、调用工具、验证结果并交付证据。

A curated guide to Data Agent architectures, implementations, research, competitions, and talks, with Chinese reading notes and links to original sources.

**425 条资料** · `101` 架构与实践 · `51` 公开实现 · `46` 分享与议程 · `157` 研究 · `38` 持续文档 · `32` 评测

**资料截止：2026-12-25（Asia/Shanghai）** · [本批新增 15 条、补标 14 条](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-agent-coordination#library) · [收录方法](METHODOLOGY.md) · [机器可读索引](resources.json)

![Data Agent 系统参考图。身份、权限、预算和审计贯穿上下文检索、工具执行与结果验证。运行记录经评测与人工审核后用于改进。](data-agent-system-map-v2.png)

*本仓原创系统图。建议沿同一个问题追踪业务口径、工具调用、校验结果与证据来源。*

<a name="按目标阅读"></a>

## 从这里开始 · Start here

| 你想做什么 | 建议入口 |
| --- | --- |
| 建立全景认识 | [先看结论](#先看结论) · [2026 十个起点](#2026-十个起点) |
| 设计或评审 Data Agent | [参考架构与工作流](#一眼看懂-data-agent) · [交付成熟度](#交付成熟度从会回答到可托付) · [设计评审模板](DESIGN_REVIEW.md) |
| 选择实现并跑通样例 | [项目指南](PROJECT_GUIDE.md#按任务选择起点) · [实现选型快表](#选型快表) |
| 找讲义、实录与工程案例 | [公开分享](TALKS.md) · [DataFunTalk](TALKS.md#datafuntalk-讲义与图文实录) · [国内案例](#国内工程案例与项目文档) · [海外案例](#海外工程案例与项目文档) |
| 找论文、数据和复现入口 | [论文目录](PAPERS.md) · [本仓实跑记录](#论文筛选与本仓实跑) · [评测基准](#benchmark-选择指南) |
| 验证 Agent 的执行和修复 | [执行与评测实战](AGENT_PRACTICE.md) · [漏筛反例](examples/filter-counterexample.sql) · [IntentGuard 复算](reproductions/intentguard.md) |
| 拆分任务并核对工具调用 | [多智能体协作、任务规划与工具调用](AGENT_COORDINATION.md) · [按机制筛选](https://pyramiding.github.io/awesome-data-agents/?topic=coordination#library) · [两项离线实测](reproductions/agent-coordination.md) |
| 训练分析 Agent 并验证奖励 | [强化学习、轨迹优化与奖励模型](AGENT_TRAINING.md) · [按训练机制筛选](https://pyramiding.github.io/awesome-data-agents/?topic=training#library) · [两个 CPU 实验](reproductions/agent-rewards.md) |
| 让 Agent 从错误中学习 | [自我进化、记忆与错误修复](AGENT_LEARNING.md) · [按机制筛选](https://pyramiding.github.io/awesome-data-agents/?topic=learning#library) · [分库复算](reproductions/memory-transfer.md) |
| 看竞赛、数据与获奖方案 | [KDD Cup 与阿里云天池](#竞赛与赛后方案) |
| 回查收录批次 | [更新记录与网页版批次链接](UPDATES.md) |

## 先看结论

以下判断来自本仓对 2026 年公开材料的归纳。

1. **给业务上下文设负责人。** 按问题选取相关表结构、指标定义、血缘和历史 SQL。为上下文记录来源、版本、更新时间和负责人。 [OpenAI](https://openai.com/index/inside-our-in-house-data-agent/) · [Anthropic](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude) · [Snowflake](https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/)
2. **把执行约束和校验落实到工具。** 用语义层约束统计粒度和表关联，防止关联后重复计数。分别检查查询能否执行、结果是否正确、口径是否一致，并保留查询与来源。
3. **用真实任务评估上线条件。** 检查证据是否齐全、应拒答时是否拒答、权限是否生效，并记录成本与时延。先跑通单 Agent 的执行和验证，再根据并行、分工或隔离的实际需要拆分。 [Hex](https://hex.tech/blog/evaluate-data-agents/) · [DAB](https://arxiv.org/abs/2603.20576) · [ClickHouse](https://clickhouse.com/blog/agentic-analytics-benchmark-data-agent-mnist)

## 一眼看懂 Data Agent

一条可交付的分析需要用对数据和业务口径，在授权范围内执行，并留下可复核的证据。下表按**上下文、执行、验证和治理**梳理各环节的职责。

| 环节 | 要回答的问题 | 常见组件 | 交付时核对什么 |
|---|---|---|---|
| **Know · 上下文** | Agent 使用了哪些业务定义和数据？ | 表结构、指标、术语表、血缘、历史查询、本体、Skills | 能查到上下文的来源、版本和更新时间，且符合提问者的权限 |
| **Act · 执行** | Agent 如何把问题变成受控步骤？ | 澄清、计划、工具选择、SQL/Python/Spark、Sandbox、停止条件 | 每一步可中断、可复现；高风险工具受限，凭据不进入模型上下文 |
| **Prove · 验证** | 读者如何复核答案？ | 语法与语义检查、结果校验、引用和执行记录 | 展示数据来源与校验结果。证据不足时说明缺口、澄清或转人工 |
| **Control · 运营** | 上线后如何持续安全、稳定地工作？ | 权限、审批、审计、Trace、Evals、回归集、成本/时延预算、反馈与记忆 | 质量退化可发现，错误可追踪，写操作可审批，版本可回滚 |

```text
业务问题
   ↓
意图识别与澄清 ───────────── 身份、权限与风险策略
   ↓
上下文路由 ───── Schema｜指标｜术语｜血缘｜历史｜Skills
   ↓
计划与工具选择 ───────────── 任务分解、预算、停止条件
   ↓
受控执行 ─────── SQL｜Python｜Spark｜搜索｜BI
   ↓
多层验证 ─────── 可运行｜结果｜语义｜证据｜不确定性
   ↓
回答或经审批的行动
   ↺
Trace → Evals → 回归 → 反馈/记忆
```

读案例时，可以先用这条流程标出项目覆盖的环节，再核对执行失败、权限不足或证据缺失时系统如何处理。

## 交付成熟度：从会回答到可托付

这里的 M0–M4 用于评审交付条件。按系统能稳定完成的任务，以及已有的验证与治理能力，判断它适合进入哪类工作流。

| 阶段 | 系统能做什么 | 升级前必须补齐 |
|---|---|---|
| **M0 · 可检索** | 找到相关表、指标和文档，回答定义类问题 | 权威来源、权限过滤、上下文新鲜度 |
| **M1 · 可执行** | 运行 SQL/代码，产出表格或图表 | 只读默认、Sandbox、超时/行数限制、可复现产物 |
| **M2 · 可验证** | 检查计划、查询、结果和业务语义，并附带证据 | 失败分类、确定性校验、引用、拒答与人工升级路径 |
| **M3 · 可运营** | 在生产环境持续服务，并发现质量回退 | Trace、版本化回归集、Baseline、成本/时延预算、发布门禁 |
| **M4 · 可行动** | 在明确授权后触发下游流程或写操作 | 人工审批、最小权限、幂等、回滚与完整审计 |

准备升级时，先核对该阶段的权限、校验与回滚条件，再把能验证的要求写入验收项。 [Data Agent 设计评审模板](DESIGN_REVIEW.md)

## 工程模式与反模式

| 反模式 | 典型症状 | 更稳妥的工程模式 |
|---|---|---|
| **把全库表结构放进提示词** | 上下文过长、过时，命中原因难解释 | 分层检索，只装配与当前问题有关的 Schema、指标和历史证据 |
| **SQL 能跑就算正确** | 统计粒度、表关联、单位或业务口径可能有误 | 把执行校验、结果校验、语义校验与证据检查拆开 |
| **默认拆成多个 Agent** | 状态、成本和故障链路变复杂，却没有明确收益 | 先完成单 Agent 闭环；仅在并行、分工或隔离确有需要时拆分 |
| **模型直连全部数据与工具** | 权限过宽、凭据暴露、工具选择不可控 | 通过受治理工具层连接，采用最小权限、只读默认和 Sandbox |
| **只测演示样例** | 常规样例能跑通，遇到表结构异常、口径歧义或数据缺失就失效 | 用真实任务构建回归集，记录失败类型并对照候选版本与基线 |
| **永久记忆但没有治理** | 旧口径与错误经验被持续复用 | 记录记忆的来源、版本、负责人和失效条件 |
| **直接开放写操作** | 分析错误被放大为下游动作 | 写操作单独授权，并增加审批、幂等、审计与回滚 |

## 2026 十个起点

按生产架构、工程实现与评测研究串起阅读顺序。

1. **2026-01-29 · [Inside OpenAI’s in-house data agent](https://openai.com/index/inside-our-in-house-data-agent/)** — 表使用、人工标注、Codex 代码富化、组织知识、记忆和运行时上下文六层 grounding；同时公开了 SQL/结果联合评测思路。
2. **2026-06-03 · [How Anthropic enables self-service data analytics with Claude](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude)** — 把可信数据基础、source of truth、Skills、验证与同代码评审流程连接起来。
3. **2026-05-19 · [Data Agent Kit brings data skills and tools to your IDE or CLI](https://cloud.google.com/blog/products/data-analytics/data-agent-kit-brings-data-skills-and-tools-to-your-ide-or-cli/)** — “通用 Coding Agent + Data Skills + MCP tools”路线的代表。
4. **2026-05-08 · [Pushing the Frontier for Data Agents with Genie](https://www.databricks.com/blog/pushing-frontier-data-agents-genie)** — 专项知识搜索、并行思考、多模型和自纠错/验证的组合设计。
5. **2026-03-19 · [The Agent Context Layer for Trustworthy Data Agents](https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/)** — 从语义、规则、权限和验证解释可信 Data Agent 的上下文层。
6. **2026-04-16–18 · [Shopee：从 AI 取数到智能分析](https://qcon.infoq.cn/2026/beijing/presentation/7006)** — 从单链 RAG 到渐进披露 Multi-Agent、File-as-Context、Sandbox、Skills 与评测运营闭环。
7. **2026-02-04 · [Data Agents: Levels, State of the Art, and Open Problems](https://arxiv.org/abs/2602.04261)** — 用于核对 L0–L5 的自治分级及各阶段的能力边界。
8. **2026-03-21 · [Can AI Agents Answer Your Data Questions?](https://arxiv.org/abs/2603.20576)** — 面向真实企业异构数据库任务的 DAB benchmark；建议同时查看最新版论文与榜单。
9. **2026-08-04 · [DataSpace](https://arxiv.org/abs/2608.03451)** — 410 个跨语言任务、六种模态与确定性表格评测，也是 KDD Cup 2026 Data Agent Track 的官方 benchmark。
10. **2026-09-15 · [EvoOntology](https://github.com/ruc-datalab/EvoOntology)** — 通过 MCP 暴露可版本化、可自演进的 Ontology Layer，直接回应语义层维护成本问题。

## 工程实践与公开分享

先读案例中的架构和实现，再核对公开样例、执行记录或评测。把能复查的条件写成验收项。 [实录、回放与讲义](TALKS.md) · [按任务选项目](PROJECT_GUIDE.md#按任务选择起点) · [设计评审模板](DESIGN_REVIEW.md)

<a name="中文与国内实践"></a>
<a name="已公开材料"></a>

### 国内工程案例与项目文档

- **可信问数与结果对账。** 对照实际案例里的指标口径、统计粒度和证据引用。 [Shopee 全文实录](https://www.infoq.cn/article/LfO7mzdhxMWTtICFuTNb) · [镜舟架构与分场回放](https://mirrorship.ai/zh/events/mip-launch)
- **业务治理与运行时。** 核对下线建议所用的依赖证据、工具授权和审计记录。 [网易智企 DACon 实录](https://www.cnblogs.com/163yun/articles/23555859) · [腾讯 DataBuddy Runtime](https://developer.cloud.tencent.cn/article/2735067)
- **验收条款。** 从团体标准征求意见稿提取溯源、任务恢复和人工干预检查项。 [征求意见稿](https://www.isc.org.cn//profile//2026/11/04/ba0151d7-1449-443f-a906-728138495601.pdf) · [官方通知](https://www.isc.org.cn/article/30968611055464448.html)

[国内工程专题批次 · 10 条](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-china-engineering-enrichment#library) · [国内项目文档路线](PROJECT_GUIDE.md#国内项目文档阅读路线)

### 海外工程案例与项目文档

- **语义口径的维护。** 追踪领域负责人审核、样例失效和查询来源。 [Spotify Vedder](https://engineering.atspotify.com/2026/6/encoding-your-domain-expert-the-context-layer-behind-spotifys-data-assistant) · [DoorDash Vera](https://careersatdoordash.com/blog/inside-vera-doordashs-data-agent/)
- **权限和运行证据。** 比较终端用户身份、查询预算、部署隔离和审计。 [Thales 实录](https://answers.databricks.com/ai-agents-at-scale-thales-transformed-ife-databricks-genie-CKWj85NUA1Y) · [CPF Board AskPorto 实录](https://answers.databricks.com/askporto-building-intelligent-data-analytics-databricks-genie-N4E0DPd66JQ) · [incident.io](https://incident.io/blog/agentic-data-analyst-pt-i)
- **发布前评测。** 给工具规则设计正反样本，再对照候选版本与现网基线。 [Pinterest 评测](https://medium.com/pinterest-engineering/how-pinterest-improved-analytics-agent-compliance-with-loop-engineering-d3c52d0abaa2) · [Snowflake Agent 版本评测](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/agent-evaluations)

[海外工程专题批次 · 13 条](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-international-engineering-enrichment#library) · [海外项目文档路线](PROJECT_GUIDE.md#海外项目文档阅读路线)

### 国际资料导航

| 工程问题 | 建议先读 |
| --- | --- |
| 如何限定数据工程 Agent 的验证范围 | [dbt Wizard Harness](https://docs.getdbt.com/blog/wizard-agent-harness) · [dbt Agent Skills](https://docs.getdbt.com/blog/dbt-agent-skills) |
| 怎样设计分析工具和持久状态 | [Cube Analytics Harness](https://cube.dev/blog/building-an-agentic-analytics-harness) · [Preset 生产化拆解](https://preset.io/blog/preset-chatbot-technical-deep-dive/) |
| 如何维护业务上下文并回归其收益 | [Hex 上下文建议](https://hex.tech/blog/introducing-context-suggestions/) · [MotherDuck 仓内上下文](https://motherduck.com/blog/context-belongs-in-the-warehouse/) · [Xorq 配对实验](https://xorq.dev/blog/orientation-over-reasoning/) |
| 怎样保留用户身份和工具访问证据 | [AWS 身份传播](https://aws.amazon.com/blogs/security/identity-aware-ai-data-agents-with-aws-lake-formation-and-trusted-identity-propagation/) · [Genie MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp) |

### DataFunTalk 讲义与图文实录

可读同济讲者公开的原始 PDF，也可从小红书、观远和 Datus 的图文分享了解问数与数据工程实践。导航逐项标明材料形式和访问条件。 [分享导航](TALKS.md#datafuntalk-讲义与图文实录) · [网页版筛选](https://pyramiding.github.io/awesome-data-agents/?type=talk&tag=datafuntalk#library)

### 会议议程与公开材料核验

11 月 2 日复核了 QCon 上海与 DACon 北京的部分场次。标为「仅有议程」的资料可查讲者、时间和提纲。录像、实录和讲义的核验结果随场次记录。 [QCon 上海专题](https://qcon.infoq.cn/2026/shanghai/track/1976) · [DACon 北京议程](https://www.bagevent.com/event/9196611) · [11 月 2 日议程复查](UPDATES.md#2026-11-02)

## 开源实现与公开源码

### 选型快表

先按部署目标选起点，再核对对应版本、运行环境和许可证。 [项目路线与采用条件](PROJECT_GUIDE.md) · [网页版公开实现](https://pyramiding.github.io/awesome-data-agents/?type=open-source#library)

| 采用目标 | 可先看 | 值得关注 | 采用前检查 |
|---|---|---|---|
| 给现有 Coding Agent 增加数据能力 | Google Data Agent Kit Plugin | Skills 与 MCP tools 的组合 | 支持的数据源、客户端兼容性与权限范围 |
| 用元数据图谱支撑可信分析 | DataHub Analytics Agent | Context Graph 读写与知识反馈 | 元数据完整度、Warehouse 连接和写回边界 |
| 做 dbt / SQL 工程 Agent | Altimate Code | 确定性工具、编译与校验 | 项目兼容性、执行隔离和人工 Review 门禁 |
| 做企业多源分析 | DataFoundry | 统一语义、只读边界与审计回放 | 项目仍处早期，需验证连接器和运维能力 |
| 编排复杂分析计划 | DeepEye | Typed DAG、Validator、Optimizer、Executor | 研究实现与生产治理之间的补齐成本 |
| 建设可演进语义层 | EvoOntology | 版本化 Ontology 与 MCP 暴露 | 本体维护责任、变更审核和回滚机制 |
| Java / Spring 技术栈 | Spring AI Alibaba DataAgent | Graph 编排、SQL/Python 分析、MCP/RAG | 与现有权限、数据源和观测体系的集成 |
| 语义建模驱动问数 | WrenAI | 开放上下文层与语义模型 | 多许可证边界、部署模式和治理需求 |

[11 月补录的固定项目启动路线](PROJECT_GUIDE.md#11-月专题补录的启动路线) · [可跟做的实现与样例](PROJECT_GUIDE.md#本轮可跟做的实现) · [托管平台官方教程](PROJECT_GUIDE.md#托管平台沿官方教程复现)

<a name="持续更新的产品与架构文档"></a>
<a name="国际平台接入与实现细节"></a>

从 [网页版技术文档](https://pyramiding.github.io/awesome-data-agents/?type=living-doc#library) 查官方接入、权限、运行时与评测说明。

## 论文与评测

论文目录给出论文原文、作者发布的代码与数据、运行条件和核验范围。网页版可按会议、届次、数据开放范围及复现状态筛选。 [论文目录](PAPERS.md) · [网页版论文筛选](https://pyramiding.github.io/awesome-data-agents/?type=research#library)

### 学术会议论文

<a name="sigmod-vldb-论文"></a>
<a name="cidr-edbt-dasfaa-论文"></a>
<a name="naacl-eacl-coling-论文"></a>
<a name="sigir-cikm-wsdm-论文"></a>
<a name="aaai-ijcai-icde-论文"></a>
<a name="kdd-neurips-www-论文"></a>
<a name="icml-等会议"></a>

[SIGMOD / VLDB](PAPERS.md#sigmod-vldb-论文) · [CIDR / EDBT / DASFAA](PAPERS.md#cidr-edbt-dasfaa-论文) · [NAACL / EACL / COLING](PAPERS.md#naacl-eacl-coling-论文) · [SIGIR / CIKM / WSDM](PAPERS.md#sigir-cikm-wsdm-论文) · [AAAI / IJCAI / ICDE](PAPERS.md#aaai-ijcai-icde-论文) · [KDD / NeurIPS / WWW](PAPERS.md#kdd-neurips-www-论文) · [ICML 等会议](PAPERS.md#icml-等会议)

### 附代码与数据的论文

<a name="11-月论文补录"></a>

[公开代码与数据入口](PAPERS.md#附代码与数据的论文) · [11 月论文补录](PAPERS.md#11-月论文补录) · [其他研究资料](PAPERS.md#其他研究资料)

### 论文筛选与本仓实跑

三个样例的运行记录列出固定版本、命令、实际输出与测试范围。 [PrepBench 评测输入](reproductions/prepbench.md) · [AutoDDG 本地描述生成](reproductions/autoddg.md) · [QuWARTS 文档抽取与查询](reproductions/quwarts.md) · [网页版样例筛选](https://pyramiding.github.io/awesome-data-agents/?type=research&verification=sample-run#library)

**训练集正负样本各一半，每道题的候选也平衡吗？** GradeSQL 平衡版原有 2,642 个正负等量的题组，按同题 SQL 原文去重后，其中 1,334 组仍然等量。再看 V-tableR1 的 12 个评分用例，检查过程分跨过阈值时，正确答案能多拿多少分。 [复算命令与结果](reproductions/agent-rewards.md) · [工程实践与会议视频](TALKS.md#强化学习与轨迹优化)

### 执行与评测实战

**SQL 查出的数字对了，筛选条件就一定写全了吗？** 用两组 SQLite 样例复现漏筛和关联重复计数，再用 IntentGuard 的公开记录区分改对、仍然答错和转为澄清或放弃三种结果。 [专题导读](AGENT_PRACTICE.md) · [逐题复算](reproductions/intentguard.md) · [查询校验专题 4 篇论文](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-query-verification&type=research#library)

**记住修复经验，下一题就能答对吗？** 在 [Memory Crystallization](https://arxiv.org/abs/2608.07213) 公开的 1,382 对同库新题记录中，加入记忆后有 127 次由错转对、67 次由对转错，首答准确率净增 4.34 个百分点。另一组允许重试的实验中，最终准确率差异未达到统计显著。 [离线复算与分库结果](reproductions/memory-transfer.md) · [如何设计对照实验](AGENT_LEARNING.md#如何验证经验真的有用)

### 竞赛与赛后方案

- **KDD Cup 2026** 在多模态工作区考查检索、执行与结构化结果。先核对赛规和最终榜单，再读 8 支队伍的原始讲义。 [赛规](https://dataagent.top/rules) · [最终榜单](https://dataagent.top/leaderboard) · [讲义与回放](https://dataagent.top/presentations)
- **阿里云天池** 收录 DeepSearch、AFAC 长文档问答与多模态研报、首届中文 NL2SQL。条目分别标明样题、评分办法和数据访问条件。 [天池赛题](https://pyramiding.github.io/awesome-data-agents/?type=evaluation&tag=tianchi#library) · [全部竞赛](https://pyramiding.github.io/awesome-data-agents/?type=evaluation&tag=competition#library)

### Benchmark 选择指南

| 你想验证什么 | 可先看 | 主要信号 | 使用时注意 |
|---|---|---|---|
| 数据模型变更与管道修复 | [ADE-bench](https://github.com/dbt-labs/ade-bench) | dbt 项目、真实数据、隔离容器和测试 | 固定任务/工具/引擎版本，联合记录成本和运行时 |
| 企业异构数据库问答 | [DAB](https://arxiv.org/abs/2603.20576) | 真实企业任务、端到端分析能力 | 以最新版任务和榜单为准，避免混用早期规模 |
| 跨领域技能覆盖 | [AgenticDataBench](https://arxiv.org/abs/2607.01647) | 领域与细粒度 Skill 标签 | 用技能标签定位薄弱项，再用实际任务验证 |
| 多模态工作区分析 | [DataSpace](https://arxiv.org/abs/2608.03451) | 六种模态、确定性表格评测 | 需同时评估检索、执行和最终产物 |
| 端到端数据工程 | [DataClawEval](https://arxiv.org/abs/2607.28033) · [作者代码](https://github.com/Dicemy/DataClawEval) | PySpark、MySQL、HiveSQL、Presto/Trino、FlinkSQL | 关注环境复现、依赖与执行副作用 |
| 生产分析问题的成本质量权衡 | [ClickHouse Agentic Analytics Benchmark](https://clickhouse.com/blog/agentic-analytics-benchmark-data-agent-mnist) | 通过率、成本、时延与轮次预算 | 模型和工具配置会显著影响横向比较 |

## 增量更新

**12 月 25 日 · 多智能体协作、任务规划与工具调用** · 在 148 道 BIRD 配对题上，关闭 SQL 修复前后均答对 80 题，却有 12 题对错发生变化。沿着这些题回查工具何时真正被调用，再用五条合成轨迹检查预测前数据是否就绪。 [专题导读](AGENT_COORDINATION.md) · [复算结果](reproductions/agent-coordination.md) · [网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-agent-coordination#library)

**12 月 25 日 · 强化学习、轨迹优化与奖励模型** · 从 [Zuora 的轨迹回放](https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/) 到 [Agent Lightning 的角色训练](https://github.com/microsoft/agent-lightning/blob/6db3c73dc0af2e50fe80e56873a57c1703f1b2a7/docs/how-to/train-sql-agent.md)，跟踪一条分析轨迹怎样进入训练，以及如何验证收益。 [专题导读](AGENT_TRAINING.md) · [网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-rl-trajectories-rewards#library)

**12 月 25 日 · 自我进化、记忆与错误修复** · 新增 9 篇论文、3 个开源项目和 4 份工程与评测资料。沿着一次 SQL 修复，追踪经验如何写入、何时调用、何时撤回。 [专题导读](AGENT_LEARNING.md) · [网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-memory-and-repair#library)

**12 月 25 日 · 查询校验与执行恢复** · 从 [DataEase 关联指南](https://github.com/dataease/dataease/blob/7417798d5bb1f59103f23d446154e0d435dafb5e/core/core-backend/src/main/resources/ai/prompts/dataset-sql-guide/join.md) 看如何避免重复计数，从 [GitHub Qubot](https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/) 看如何把反复重试变成目录修订。 [项目练习](PROJECT_GUIDE.md#从问数到验收) · [网页版批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-query-verification#library) · [完整更新记录](UPDATES.md)

<a name="11-月工程落地与开源实现补录"></a>
<a name="2026-11-30可跟做的工程分享与开源实现"></a>
<a name="2026-11-25增量更新"></a>
<a name="2026-11-21增量更新"></a>
<a name="2026-11-20增量更新"></a>
<a name="2026-11-06重点项目证据复核"></a>
<a name="2026-11-05技术文档项目路线与公开分享"></a>

<details>
<summary>此前的专题和更新入口</summary>

[11 月工程实践补录](UPDATES.md#11-月工程落地与开源实现补录) · [11 月 30 日工程增量](UPDATES.md#2026-11-30可跟做的工程分享与开源实现) · [11 月 25 日增量](UPDATES.md#2026-11-25增量更新) · [11 月 21 日增量](UPDATES.md#2026-11-21公开分享技术博客与项目文档) · [11 月 20 日增量](UPDATES.md#2026-11-20技术博客与公开分享) · [11 月 6 日证据复核](UPDATES.md#2026-11-06六个项目证据复核与自动校验) · [11 月 5 日项目文档与分享](UPDATES.md#2026-11-05项目技术文档与公开分享扩充)

</details>

## 贡献与勘误

如果有可公开访问的原始资料，或发现日期、链接、许可证及访问状态有误，欢迎用中文或英文提交 Issue。 [推荐资料或提交勘误](https://github.com/Pyramiding/awesome-data-agents/issues/new/choose)

提交资料 PR 时，请在索引记录原始链接、可核验的日期、材料类型、技术要点与核验范围。论文目录从索引自动生成。 [机器可读索引](resources.json) [贡献指南](CONTRIBUTING.md) · [网页版与生成流程](WEB.md)

本仓提供资料索引、编辑归纳与工程评审模板，不代表对任何产品、论文结果或许可证状态的背书。链接内容与许可证可能变化，采用前请再次核验。

## 许可 / License

本仓库的原创文字、注释、资料的选择与编排，以及原创图示，采用 [Creative Commons Attribution 4.0 International（CC BY 4.0）](LICENSE) 许可，且仅限于贡献者有权授予的著作权及类似权利。允许转载、改编和商用；分享时须适当署名、附许可链接并说明是否修改。可署名为「Pyramiding 与贡献者，Awesome Data Agents」，并链接到[本仓库](https://github.com/Pyramiding/awesome-data-agents)。

外链文章、论文、代码、数据集和其他第三方材料仍适用各自的权利与许可；收录或引用不意味着本仓库授予其使用权。商标权不在本许可范围内。不受著作权或类似权利保护的材料，以及法律允许的例外使用，不受本许可新增限制。

Original text, annotations, selection and arrangement of resources, and original diagrams in this repository are licensed under [CC BY 4.0](LICENSE), only to the extent the contributors hold the relevant copyright and similar rights. You may share and adapt this material, including commercially, with appropriate attribution, a license link, and an indication of changes. Suggested attribution: “Pyramiding and contributors, Awesome Data Agents,” with a link to [this repository](https://github.com/Pyramiding/awesome-data-agents).

Linked articles, papers, code, datasets, and other third-party materials remain subject to their respective rights and licenses. Inclusion or citation does not grant rights to those materials. Trademark rights are not licensed. Material not protected by copyright or similar rights, and uses permitted by applicable exceptions or limitations, remain unaffected. See the [license summary](https://creativecommons.org/licenses/by/4.0/) and [full legal text](LICENSE).
