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

![The FalOTS perturbation combines the SAM direction with an orthogonal target-aware component. The accompanying CIFAR-10 panels compare the loss landscapes of SGD, SAM, and FalOTS.](assets/falots-overview.webp)

## Results

The preprint evaluates FalOTS on eight benchmarks across natural images, medical images, and text. The table shows **balanced test accuracy (%) at a 45% labeling budget** for the four natural image benchmarks, averaged over five seeds with pooled imbalance γ = 20. Dirichlet α = 0.1 corresponds to strongly non-i.i.d. clients and α = 100 to nearly i.i.d. clients.

| Dataset | α | FairFAL | FedSAM | FalOTS | Δ vs. FedSAM (pp) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fashion-MNIST | 0.1 | 87.47 | 87.97 | **88.00** | +0.03 |
| CIFAR-10 | 0.1 | 60.46 | 62.04 | **63.28** | +1.24 |
| CIFAR-100 | 0.1 | 29.24 | 30.73 | **31.95** | +1.22 |
| Tiny ImageNet | 0.1 | 21.47 | 22.14 | **22.64** | +0.50 |
| Fashion-MNIST | 100 | 88.91 | 89.63 | **89.84** | +0.21 |
| CIFAR-10 | 100 | 64.53 | 66.91 | **68.28** | +1.37 |
| CIFAR-100 | 100 | 30.03 | 31.18 | **31.63** | +0.45 |
| Tiny ImageNet | 100 | 21.25 | 21.55 | **22.08** | +0.53 |

![Balanced test accuracy curves across labeling budgets for Fashion-MNIST, CIFAR-10, CIFAR-100, and Tiny ImageNet, at α = 0.1 and α = 100, using the global query selector.](assets/natural-image-results.webp)

The curves show results with the global query selector. See [Tables 5 and 6 in the preprint](https://arxiv.org/pdf/2612.12503v1#page=36) for all reported budgets and baseline scores, including local query selectors.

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
