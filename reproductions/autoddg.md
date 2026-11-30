# AutoDDG 本地最小复现

在 2026-11-30 用 macOS arm64、Python 3.12.12、PyTorch 2.12.1 与 Transformers 4.57.6，运行了作者固定提交的画像与描述生成。模型用 SmolLM2-135M-Instruct 在 CPU 上推理，无需 API Key。输入是公开示例的前 12 行、3 列，用其中 4 行和统计画像生成描述。 [论文](https://doi.org/10.1145/3786626) · [固定代码](https://github.com/VIDA-NYU/AutoDDG/tree/f286ac697bdb0a199eac1ce0778401f30341b4bb) · [作者示例](https://github.com/VIDA-NYU/AutoDDG/tree/f286ac697bdb0a199eac1ce0778401f30341b4bb/examples) · [固定模型](https://modelscope.cn/models/HuggingFaceTB/SmolLM2-135M-Instruct/files?revision=c134cb42e51e0d1f29041149173377c623c99b25)

## 准备环境

在空目录运行以下命令，需要 Git、uv 及约 270 MB 的模型下载。依赖使用作者锁文件。此次实测从公开镜像获取相同的轮包，逐项核对锁文件哈希后离线安装。

```sh
git init -q source
git -C source fetch --depth=1 https://github.com/VIDA-NYU/AutoDDG.git f286ac697bdb0a199eac1ce0778401f30341b4bb
git -C source checkout --detach FETCH_HEAD
uv venv --python 3.12 .venv
uv export --project source --frozen --no-dev --extra local-llm \
  --no-emit-project --output-file locked-requirements.txt
uv pip install --python .venv/bin/python --require-hashes -r locked-requirements.txt

mkdir -p weights
model_url=https://modelscope.cn/models/HuggingFaceTB/SmolLM2-135M-Instruct/resolve/c134cb42e51e0d1f29041149173377c623c99b25
for file in config.json generation_config.json tokenizer.json tokenizer_config.json special_tokens_map.json model.safetensors; do
  curl --proto "=https" -fsSL "$model_url/$file" -o "weights/$file" || exit 1
done
shasum -a 256 -c <<'CHECKSUM'
5af571cbf074e6d21a03528d2330792e532ca608f24ac70a143f6b369968ab8c  weights/model.safetensors
CHECKSUM
```

## 运行生成

在同一目录保存以下脚本为 `reproduce.py`。

```python
from pathlib import Path

import pandas as pd
import torch
from autoddg import AutoDDG, __version__

torch.set_num_threads(4)
torch.manual_seed(0)
root = Path(__file__).resolve().parent
frame = pd.read_csv(
    root / "source/examples/clark_dataset.csv",
    usecols=["Age", "BMI", "Tumor_Size_cm"],
    nrows=12,
)
agent = AutoDDG(
    model_name=str(root / "weights"),
    use_local_llm=True,
    local_llm_device="cpu",
    local_llm_dtype="float32",
    description_words=35,
)
profile, _ = agent.profile_dataframe(frame)
assert profile.strip()
_, description = agent.describe_dataset(
    frame.head(4).to_csv(index=False),
    dataset_profile=profile,
    use_profile=True,
)
assert description.strip()
(root / "description.txt").write_text(description, encoding="utf-8")
print(f"autoddg={__version__}, rows={len(frame)}, columns={len(frame.columns)}")
print(f"profile_chars={len(profile)}, description_chars={len(description)}")
```

```sh
PYTHONPATH="$PWD/source/src" HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 \
  OMP_NUM_THREADS=4 .venv/bin/python reproduce.py
```

## 实测结果

进程以状态码 `0` 退出，写入 `description.txt`。生成文本提到了年龄、BMI 和肿瘤大小三项，保留结构与长度供复核。

```text
autoddg=0.1.2, rows=12, columns=3
profile_chars=584, description_chars=384
```

运行中出现 PyTorch 和 pandas 的弃用提示，未影响本次输出。小模型用于验证本地生成链路，输出为 63 个英文词。论文的描述质量、检索基准和得分未复现。
