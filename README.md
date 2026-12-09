# FalOTS

**Orthogonal Target-Aware SAM for Federated Active Learning Under Global Class Imbalance**

[![arXiv preprint](https://img.shields.io/badge/arXiv-2612.12503-b31b1b?logo=arxiv&logoColor=white)](https://arxiv.org/abs/2612.12503)
[![Project Page](https://img.shields.io/badge/Project%20Page-FalOTS-2549b1?logo=githubpages&logoColor=white)](https://phutran1005.github.io/FalOTS/)
[![Code release pending](https://img.shields.io/badge/code-release%20pending-636b7a)](#release-updates)
[![GitHub stars](https://img.shields.io/github/stars/PhuTran1005/FalOTS?style=flat&logo=github&label=stars)](https://github.com/PhuTran1005/FalOTS/stargazers)
[![Approximate README views](https://hits.sh/github.com/PhuTran1005/FalOTS.svg?label=README%20views&color=3157b7)](https://hits.sh/github.com/PhuTran1005/FalOTS/)

[Preprint PDF](https://arxiv.org/pdf/2612.12503) · [Project page files](https://github.com/PhuTran1005/FalOTS/tree/project-page/docs) · [GitHub Releases](https://github.com/PhuTran1005/FalOTS/releases)

Dinh Phu Tran, Seon Kwon Kim, Thao Do, Dam Hoang Phuong, Minh Son Hoang, Saad Wazir, Seungmin Yang, and Daeyoung Kim  
School of Computing, KAIST, Republic of Korea

## Overview

In federated active learning, the combined labeled data across clients can have a very different class distribution from the desired evaluation distribution. This mismatch can persist even when client data is nearly i.i.d. and changes as new labels are acquired.

FalOTS adapts sharpness-aware minimization (SAM) to this mismatch during local training. It uses the target and current global labeled class priors to estimate a target-aware gradient. It then adds the normalized component orthogonal to the empirical gradient to the SAM perturbation and computes descent with the original unweighted loss.

The preprint reports experiments on eight benchmarks across natural images, medical images, and text. On CIFAR-100 with a pooled imbalance ratio of 20, Dirichlet α = 0.1, and a 45% labeling budget, FalOTS reaches **31.95%** test accuracy versus **30.73%** for FedSAM and **29.24%** for FairFAL.

## Release updates

| Date | Update |
| --- | --- |
| 2026-12-09 | [arXiv v1 preprint](https://arxiv.org/abs/2612.12503v1) released. |

The research implementation is pending release while the paper is under review. To follow future releases, select **Watch → Custom → Releases** on GitHub.

## Citation

```bibtex
@misc{tran2026falots,
  title         = {{FalOTS}: Orthogonal Target-Aware {SAM} for Federated Active Learning Under Global Class Imbalance},
  author        = {Dinh Phu Tran and Seon Kwon Kim and Thao Do and Dam Hoang Phuong and Minh Son Hoang and Saad Wazir and Seungmin Yang and Daeyoung Kim},
  year          = {2026},
  eprint        = {2612.12503},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url           = {https://arxiv.org/abs/2612.12503}
}
```

## Contact

For questions about the work, contact [Dinh Phu Tran](mailto:phutx2000@kaist.ac.kr).
