# Data Agent 自我进化、记忆与错误修复

[返回总览](README.md) · [专题资料库](https://pyramiding.github.io/awesome-data-agents/?topic=learning#library) · [执行与评测实战](AGENT_PRACTICE.md) · [强化学习与奖励模型](AGENT_TRAINING.md) · [复算记录](reproductions/memory-transfer.md)

**上次改对的 SQL，下一次该不该用？** 先看一个反例，再选论文或项目。若只想验证记忆的收益，直接从[逐题结果和复算命令](reproductions/memory-transfer.md#如何复算)开始，无需模型密钥。

## 同一条修复，换一个问题就错了

在本仓根目录运行[虚构的图书馆样例](examples/join-cardinality.sql)。给一本已经借出两次的书加一个主题，借阅次数不变，但这两次借阅各多匹配了一个主题。

```sh
sqlite3 -header -column :memory: < examples/join-cardinality.sql
```

| 问题 | 新增主题前 | 新增主题后 | 应保留的统计单位 |
| --- | ---: | ---: | --- |
| 有多少次借阅涉及至少有一个主题的书？ | 3 | 3 | 每次借阅只算一次，可用 `EXISTS` |
| 借阅记录和主题一共匹配了多少次？ | 5 | 7 | 每个借阅与主题的组合都要计数，保留 `JOIN` |

第一题用关联后的行数会多算。若把修复经验记成「遇到主题表就改用 `EXISTS`」，第二题又会少算。更有用的记录是「**只统计借阅次数，且主题只用来判断资格时，按借阅去重**」。把第二题作为这条经验的反例一起保存。

| 要验证的机制 | 哪些状态发生了变化 | 怎样发现问题 |
| --- | --- | --- |
| [错误修复](https://pyramiding.github.io/awesome-data-agents/?topic=learning&tag=error-repair#library) | 本题的候选查询、执行结果或计划 | 换一份能暴露错误的输入，检查原先正确的查询是否被改错 |
| [记忆](https://pyramiding.github.io/awesome-data-agents/?topic=learning&tag=memory#library) | 后续推理能读取的样例、失败记录或偏好 | 新开会话，换一个统计单位，再检查检索内容和最终结果 |
| [自我进化](https://pyramiding.github.io/awesome-data-agents/?topic=learning&tag=self-evolution#library) | 可在后续任务生效的技能、提示词或目录定义 | 固定旧版本，拿没参与改动的题做对照，出现回退时恢复旧版 |

## 九篇论文怎样读

### 先验证记忆能否迁移

| 论文 | 可以复查什么 | 代码与数据 |
| --- | --- | --- |
| [Memory Crystallization](https://arxiv.org/abs/2608.07213) | 区分重做原题、同库新题和允许继续修复三种设置。先用已公布的逐题判定复算，再决定是否重跑模型。 | [统计脚本](https://github.com/ai-jiaqian/text-to-sql-memory-crystallization/blob/0dc484c5d1654172a7bbd39785189f3c1b57356a/scripts/reproduce_paper.py) · [逐题结果](https://github.com/ai-jiaqian/text-to-sql-memory-crystallization/tree/0dc484c5d1654172a7bbd39785189f3c1b57356a/results/paired) · [分库复算](reproductions/memory-transfer.md) |
| [MERIT · REALM Workshop](https://aclanthology.org/2026.realm-1.70/) | 只检索已经结束的任务，分别记录成功修正和失败方向。固定七次修复预算，换三种题序。评测器提供正确性反馈，上线前还要测试只有执行报错的情况。 | [写入时机](https://github.com/nhatkhangcs/merit/blob/842858f9ed479e99bcd1bec0bff41cb98011d402/merit/runner.py#L715-L771) · [召回约束](https://github.com/nhatkhangcs/merit/blob/842858f9ed479e99bcd1bec0bff41cb98011d402/merit/retrieval.py#L718-L752) · [Spider](https://github.com/taoyds/spider) · [BIRD](https://bird-bench.github.io/) |
| [EvoSQL · Findings of EMNLP](https://aclanthology.org/2026.findings-emnlp.717/) | 对比单个生成器自修订与生成器、评审器共同迭代。记忆在本题的候选之间使用，跨题复用需另测。作者给出小样本运行入口，需要 GPU、vLLM 与权重。 | [自修订](https://github.com/valleysprings/EvoSQL/blob/a6d4f4fe4f4787bfa2dd1b99e64a769a87995326/src/variants/self_evolve.py) · [联合迭代](https://github.com/valleysprings/EvoSQL/blob/a6d4f4fe4f4787bfa2dd1b99e64a769a87995326/src/variants/co_evolve.py) · [BIRD](https://bird-bench.github.io/) |

**本仓复算。** 在主实验 1,382 对同库新题记录中，有记忆时，127 次由错转对，67 次由对转错。首答准确率净增 **4.34 个百分点**。分库看，`toxicology` 净增 16 次，`debit_card_specializing` 净减 3 次。另一个允许重试的实验有 1,383 对，最终准确率从 70.43% 变为 69.99%，差异未达统计显著。两组实验分母不同。[统计区间、代码版本和复算边界](reproductions/memory-transfer.md)

### 再看经验如何改变下一步行动

| 论文 | 建议复现的对照 | 代码与数据 |
| --- | --- | --- |
| [DataCOPE](https://arxiv.org/abs/2606.06416) | 从探索轨迹生成技能，在留出题上比较无技能、初版和迭代版。若多条轨迹答案一致，仍要用独立依据验算。 | [技能生成流程](https://github.com/zjunlp/DataMind/blob/a814927159470ad1624602d233f57b7c0be5882e/datacope/general/README.md) · [DABstep](https://huggingface.co/datasets/adyen/DABstep) |
| [MLEvolve](https://arxiv.org/abs/2606.06473) | 交叉开关 `agent.use_global_memory` 和 `coldstart.use_coldstart`，分开观察搜索历史与初始先验的影响。固定实验预算，统计有效提交数和分数。 | [实现](https://github.com/InternScience/MLEvolve/tree/652b3896d340120c6029d8c4dbe9eb56208f8da6) · [配置](https://github.com/InternScience/MLEvolve/blob/652b3896d340120c6029d8c4dbe9eb56208f8da6/config/config.yaml) · [MLE-Bench](https://github.com/openai/mle-bench/blob/3f3a50b15ed3a7362562dd3153bae373dde8f4d5/README.md) |
| [Recovering Wasted Compute](https://arxiv.org/abs/2608.10424) | 在 AIDE 中关闭记录、仅记录、记录并注入错误约束。看同类崩溃是否减少，一次短跑只能验证流程。需要容器、模型和竞赛数据。 | [对照说明](https://github.com/tingtang2/autoresearch-compute-recovery/blob/f9eab61e1fd70b7eaf228f1624b45af2378048e5/debug_consultant/README.md) · [任务清单](https://github.com/tingtang2/autoresearch-compute-recovery/blob/f9eab61e1fd70b7eaf228f1624b45af2378048e5/debug_consultant/competitions_9.txt) · [数据准备](https://github.com/openai/mle-bench/blob/3f3a50b15ed3a7362562dd3153bae373dde8f4d5/README.md) |

### 最后决定何时应该修复

| 论文 | 适合排查的错误 | 代码与数据 |
| --- | --- | --- |
| [SafeQL · PVLDB](https://www.vldb.org/pvldb/vol19/p2210-lee.pdf) | 列名错误导致执行失败。按 Docker 与 PostgreSQL 17 示例做局部替换，再加一个拼写相近的列，检查语义是否仍然正确。 | [三行样例及环境](https://github.com/Geonho-Lee/SafeQL/tree/8604d983420da96dccab7f170c203bc083706af6) · [实现](https://github.com/Geonho-Lee/SafeQL/tree/8604d983420da96dccab7f170c203bc083706af6/src/safeql) |
| [ErrorLLM · KDD](https://arxiv.org/abs/2603.03742) | SQL 能执行却答错。保留一组本来正确的查询，逐步统计误报、触发改写和实际改错。权重和一键脚本尚不齐全。 | [作者说明](https://github.com/DEEP-PolyU/ErrorLLM/tree/1b42860278fab7ee389395bf0ca5836b5716d57c) · [评测代码](https://github.com/DEEP-PolyU/ErrorLLM/blob/1b42860278fab7ee389395bf0ca5836b5716d57c/src/evaluation.py) · [BIRD](https://bird-bench.github.io/) |
| [BIRD 本地模型对照](https://arxiv.org/abs/2606.29733) | 只有执行失败或超时才追加修复，最多两轮。可用更正版逐题表离线复算。两组独立运行，差异还可能来自初次生成。 | [逐题 CSV](https://github.com/beskvladimir-create/nl2sql-onprem-bench/blob/cfc57842ec08119bf6d25efde8027df13ee52036/results/official_rescoring/official_per_item.csv) · [统计脚本](https://github.com/beskvladimir-create/nl2sql-onprem-bench/blob/cfc57842ec08119bf6d25efde8027df13ee52036/analysis/paper_numbers.py) · [BIRD](https://bird-bench.github.io/) |

## 三个开源项目

下表基于固定版本的源码和运行说明。这里给出建议实验，三个项目均未在本仓环境部署。

| 想看哪段实现 | 从哪里读 | 第一轮实验 |
| --- | --- | --- |
| [Dash](https://github.com/agno-agi/dash) · 失败后怎样改、怎样撤回 | [知识与记忆分区](https://github.com/agno-agi/dash/blob/6d86fca8e85b17349238389f5fad92d15e8f633f/dash/settings.py) · [启动说明](https://github.com/agno-agi/dash/blob/6d86fca8e85b17349238389f5fad92d15e8f633f/README.md) → [冒烟测试](https://github.com/agno-agi/dash/blob/6d86fca8e85b17349238389f5fad92d15e8f633f/evals/smoke.py) → [修改与回滚](https://github.com/agno-agi/dash/blob/6d86fca8e85b17349238389f5fad92d15e8f633f/evals/improve.py) | 加载示例数据并配置模型后，试 `docker compose exec dash-api python -m evals improve --rounds 1 --dry-run`。仍会调用模型。复测时另加未参与提案的题，文件回滚后单独检查数据库状态。 |
| [DataAgent](https://github.com/thornbsj/DataAgent) · 正负经验如何影响提示词 | [长期记忆](https://github.com/thornbsj/DataAgent/blob/9b5004f0cde6fa5fcdba9862b5fac2f71d9706c8/src/core/memory/long_term.py) · [任务后处理](https://github.com/thornbsj/DataAgent/blob/9b5004f0cde6fa5fcdba9862b5fac2f71d9706c8/src/core/post_process.py) → [效果判定](https://github.com/thornbsj/DataAgent/blob/9b5004f0cde6fa5fcdba9862b5fac2f71d9706c8/src/core/optimization.py) | 先读代码。覆盖后的评分累计至少五条时会比较均值。检查修改前后的题目和评分维度是否可比，再拿同一组题配对复测。部署涉及高权限容器、PostgreSQL、Milvus 和模型服务。 |
| [Agentic Analytics System](https://github.com/jaehyeon-kim/agentic-analytics-system) · 用户偏好如何进入分析链路 | [架构详解](https://jaehyeon.me/blog/2026-07-18-agentic-analytics-system/) → [编排器](https://github.com/jaehyeon-kim/agentic-analytics-system/blob/ff416bc41580a78f89df5f013b449168eed07483/src/agent/orchestrator.py) → [测试集](https://github.com/jaehyeon-kim/agentic-analytics-system/blob/ff416bc41580a78f89df5f013b449168eed07483/evaluations/golden_test_suite.json) | 配置 Python 3.12、数据服务和模型，开关 `--use-memory`，换新会话测试偏好。示例用户标识固定，测试两人隔离前先拆分标识。另查实际 SQL，文本评分无法证明记忆被正确调用。 |

## 工程团队如何处理写入和撤回

- **用户能否阻止旧偏好继续影响回答？** [观远 ChatBI 的个性化记忆](https://docs.guandata.com/product/chatbi/query-agent)分别控制记忆挖掘与引用。试着关闭引用、开启新会话、删除一条记忆并再次提问。每一步分别检查保存状态和回答依据。
- **重复失败应改哪一层？** [GitHub Qubot](https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/) 从重试轨迹发现过期知识。[Google Knowledge Catalog](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents) 则把上下文修订做成可审核的提案。对照[任务配置](https://docs.cloud.google.com/knowledge-catalog/docs/create-enrichment-tasks)，将提出修改的问题与验收问题分开。
- **技能能否迁移？** [DataCOPE 作者实操](https://huggingface.co/blog/Ningyu/skills-improve-codex-data-analysis) 展示把提炼的技能交给 Codex 后，错误发生在哪一步。样本较少且只跑一轮，适合复查过程。[配套步骤](https://github.com/zjunlp/DataMind/blob/a814927159470ad1624602d233f57b7c0be5882e/datacope/general/README.md)
- **怎样避免边考边学？** [Delphina Apex](https://delphina.ai/blog/can-ai-data-agents-learn-your-business) 使用虚构公司的 100 道题。先做 DuckDB 参考答案检查，学习结束后冻结配置，逐题新开会话，把评测答案和裁判材料与被测系统隔离。[运行说明](https://github.com/delphina-ai/apex-benchmark/blob/7040d39c7ded915e280434babc3467bd146266ff/README.md) · [公开数据](https://huggingface.co/datasets/delphina-ai/apex-benchmark)

## 如何验证经验真的有用

1. **先切分题目。** 按时间划分经验来源和后续任务，分别报告原题重做、同库新题、跨库新题。为每条经验记录适用用户、数据库、结构版本、验证方式和失效条件。先按权限与版本过滤，再按相似度召回。
2. **固定三组实验。** A 不保存经验，B 保存但不读取，C 保存并读取已核验的经验。三组从独立的相同初始状态开始，固定模型、工具、题序和重试预算。B 与 C 的差异用于观察读取效果。比较时先冻结同一份已验证记忆，避免读写互相影响。需要测试失败经验时，再将 C 拆为仅成功和成功加失败两组。
3. **记录每次翻转。** 首答和最终答案各算一次「由错转对」与「由对转错」。另报澄清、放弃、调用次数、耗时和 token 消耗。带人工或标准答案反馈的实验单独列出。按数据库和错误类型抽查退步题。
4. **保留回滚依据。** 给技能和目录修订留一个可恢复的版本。用未参与修订的问题试跑，加入上面第二种统计单位这样的反例。发现退步时，撤回修订并清除受影响的检索缓存，重跑同一批题。
