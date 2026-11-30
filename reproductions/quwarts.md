# QuWARTS 最小复现

2026-11-30 在 macOS arm64、16 GiB 内存环境核查。源码与 Player 数据固定在同一提交 `81ac94d50469e468b27fbace0adb230a3f3366cd`。[VLDB 2026 演示论文](https://www.vldb.org/pvldb/vol19/p4530-mazumder.pdf) · [作者实验说明](https://github.com/aritra741/QuWARTS/blob/81ac94d50469e468b27fbace0adb230a3f3366cd/README.md#reproducing-paper-experiments)

## 先核对作者的对照数据

`source_data/Player` 共有 216 篇原始文档，其中 player 141 篇、team 30 篇、owner 16 篇、city 29 篇。直接在作者提供的 `Data/Player/player.db` 运行 `Query/Player/Select/select_queries_player.sql` 的第二条查询，返回 141 行。两篇最短的球员文档 `player/43.txt` 和 `player/76.txt` 对应下列日期。该查询读取的是作者的对照表。

```bash
git clone https://github.com/aritra741/QuWARTS.git
cd QuWARTS
git checkout --detach 81ac94d50469e468b27fbace0adb230a3f3366cd
sqlite3 -readonly -header -column Data/Player/player.db \
  'SELECT team, name, mvp_awards, birth_date FROM player;'
```

| 作者原文 | 对照表中的 `name` | 对照表中的 `birth_date` |
| --- | --- | --- |
| `player/43.txt` | Gene Dyker Eugene Walter Dyker | `1930/2/17` |
| `player/76.txt` | Garry Witts Garrett David Witts | `1959/7/3` |

## 训练负载解析与文档入库

使用 Python 3.12.12、SQLAlchemy 2.1.8 和 SQLGlot 25.34.1，调用作者的 `LatticePlanner` 和 `DataLayer`。从作者的训练集解析出 100 条 SQL，涉及 `city`、`player`、`team` 三张表。216 篇文档被切成 5,451 个文本块并写入新建 SQLite。把同一批块再次写入后，记录数仍为 5,451。这里使用 `identify_types=False`，检查 SQL 解析、分块、写入和重复写入的行为。

```bash
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install 'SQLAlchemy==2.1.8' 'sqlglot==25.34.1'
run_dir=$(mktemp -d)
python - "$run_dir/player-ingestion.db" <<'PY'
import sys
from pathlib import Path

from quwarts.data_layer import DataLayer
from quwarts.lattice_planner import LatticePlanner, parse_sql_file

queries = parse_sql_file('Query/Player/Splits/train.sql')
lattice = LatticePlanner().parse_workload(queries, identify_types=False)
root = Path('source_data/Player')
files = sorted(root.glob('*/*.txt'))
layer = DataLayer(f'sqlite:///{Path(sys.argv[1]).resolve()}')
try:
    chunks = [
        chunk
        for path in files
        for chunk in layer.create_chunks(path.read_text(encoding='utf-8'), path.relative_to(root).as_posix())
    ]
    layer.insert_chunks(chunks)
    first_count = layer.count_chunks()
    layer.insert_chunks(chunks)
    print(len(queries), {name: len(table.columns) for name, table in sorted(lattice.tables.items())})
    print(len(files), first_count, layer.count_chunks())
finally:
    layer.close()
PY
```

```text
100 {'city': 3, 'player': 12, 'team': 4}
216 5451 5451
```

## 两篇原文的模型抽取

从 `Select/select_queries_player.sql` 第二条查询选取 `name` 和 `birth_date` 两个字段。沿用作者的负载解析、语义类型识别、约束抽取和 SQLite 入库组件。缩小范围后，直接把这两篇文档切块送入抽取器。筛选器生成、全量实体消歧及在线增量评测在论文实验中另行执行。

本地服务使用 llama.cpp b6000 与 Ollama 公共仓库中 `qwen2.5:0.5b-instruct` 的量化 GGUF。作者的 `OllamaClient` 通过 OpenAI 兼容接口访问本地服务。论文实验的 `qwen2.5:7b-instruct` 权重约 4.68 GB，本次小样本使用约 398 MB 的同系列模型。[llama.cpp b6000](https://github.com/ggml-org/llama.cpp/releases/tag/b6000) · [模型说明](https://ollama.com/library/qwen2.5:0.5b-instruct)

用上节 Python 环境补齐抽取依赖。将 `llama-server` 加到 `PATH`，以下命令在临时目录保存模型并校验权重。

```bash
python -m pip install 'openai==1.55.3' 'httpx==0.27.2' 'requests==2.32.3' 'pydantic==2.14.3'
model_dir=$(mktemp -d)
model_sha=c5396e06af294bd101b30dce59131a76d2b773e76950acc870eda801d3ab0515
curl -fL --retry 3 -o "$model_dir/qwen.gguf" \
  "https://registry.ollama.ai/v2/library/qwen2.5/blobs/sha256:$model_sha"
printf '%s  %s\n' "$model_sha" "$model_dir/qwen.gguf" | shasum -a 256 -c -
llama-server --model "$model_dir/qwen.gguf" --alias qwen2.5:0.5b-instruct \
  --host 127.0.0.1 --port 15434 --ctx-size 4096 --parallel 1 --n-gpu-layers 99
```

服务就绪后，在另一个终端打开同一源码目录并激活 `.venv`。运行结束后，用 `Ctrl+C` 停止本地服务。

```bash
curl -fsS http://127.0.0.1:15434/health
run_dir=$(mktemp -d)
OLLAMA_URL=http://127.0.0.1:15434/v1 OLLAMA_MODEL=qwen2.5:0.5b-instruct \
  python - "$run_dir" <<'PY'
import sys
from pathlib import Path

from quwarts import config
from quwarts.data_layer import DataLayer
from quwarts.extractor import ConstrainedExtractor, OllamaClient
from quwarts.lattice_planner import LatticePlanner
from quwarts.token_counter import GLOBAL_COUNTER

run_dir = Path(sys.argv[1]).resolve()
config.CACHE_DIR = run_dir / 'cache'
client = OllamaClient()
planner = LatticePlanner(client)
workload = 'SELECT player.name, player.birth_date FROM player'
planner.parse_workload([workload])
schema = planner.get_table_schema('player')
assert set(schema) == {'name', 'birth_date'}, schema

layer = DataLayer(f'sqlite:///{run_dir / "player-subset.db"}')
try:
    documents = [Path(f'source_data/Player/player/{number}.txt') for number in (43, 76)]
    chunks = [
        chunk
        for document in documents
        for chunk in layer.create_chunks(document.read_text(encoding='utf-8'), f'player/{document.name}')
    ]
    layer.insert_chunks(chunks)
    results = ConstrainedExtractor(client).extract_batch(
        [chunk.content for chunk in chunks],
        [chunk.chunk_id for chunk in chunks],
        'player', schema, set(schema), entity_col='name',
    )
    layer.create_dynamic_table('player', {column: 'TEXT' for column in schema})
    pairs = layer.bulk_insert_records('player', results)
    layer.bulk_insert_provenance('player', pairs)
    print('schema:', schema)
    print('chunks:', layer.count_chunks())
    print('sql rows:', layer.execute_sql(f'{workload} ORDER BY player.name'))
    print('extraction errors:', [result.error for result in results if result.error])
    print('model calls:', GLOBAL_COUNTER.call_count)
    assert pairs and GLOBAL_COUNTER.call_count >= 3
finally:
    layer.close()
PY

sqlite3 -readonly -header -column "$run_dir/player-subset.db" '
SELECT player.name, raw_chunks.doc_id
FROM player
JOIN row_provenance USING (row_id)
JOIN json_each(row_provenance.chunk_ids) AS source
JOIN raw_chunks ON raw_chunks.chunk_id = source.value
ORDER BY player.name;'
```

### 实际结果

首次运行的 4 次模型调用均成功，共 1,346 个输入 token 和 144 个输出 token。两个文本块产出 3 条 SQLite 记录，3 条均可追溯到原文。抽取器没有报错，但模型把 `birth_date` 的语义类型判成了 `PERSON`，并在同一人身上生成重复行。

| SQLite 中的 `name` | SQLite 中的 `birth_date` | 行级来源 | 对照结果 |
| --- | --- | --- | --- |
| Eugene Walter Dyker | `1966-01-24` | `player/43.txt` | Gene Dyker 的全名被重复建行，且把卒日填进了生日字段。 |
| Garrett David Witts | `1959-07-03` | `player/76.txt` | 日期与作者对照表一致。 |
| Gene Dyker | `1930-02-17` | `player/43.txt` | 日期与作者对照表一致。 |

使用上面的命令在新目录重跑，仍得到 3 条带出处的记录。Dyker 的两条记录保持一致，`player/76.txt` 改为输出 `Garry Witts`，生日为 `NULL`。输出位于运行目录的 `player-subset.db` 和 `cache/extractions/`。

这两篇文档检验了本地推理、原文到表的写入和行级出处。论文报告的精度与成本需要按作者 7B 配置和完整负载另行复现。[完整实验入口](https://github.com/aritra741/QuWARTS/blob/81ac94d50469e468b27fbace0adb230a3f3366cd/README.md#reproducing-paper-experiments)
