# Automatic Gemstone Classification Using Computer Vision

**Eliminating Test-Time Label Leakage via Blind Quality-Gated Segmentation & Selectively Unfrozen CNN Ensembles**

[![Live Animated Slides](https://img.shields.io/badge/Live_Presentation-Interactive_Web_Deck-10b981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://minaelhanash.github.io/gemstone-classification-cv/)
[![Open Contribution in Colab](https://img.shields.io/badge/Colab-Contribution_Pipeline-f59e0b?style=for-the-badge&logo=googlecolab&logoColor=white)](https://colab.research.google.com/github/MinaElHanash/gemstone-classification-cv/blob/main/notebooks/02_blind_dual_pipeline_and_cnns.ipynb)
[![Open Baseline in Colab](https://img.shields.io/badge/Colab-Baseline_Reproduction-38bdf8?style=for-the-badge&logo=googlecolab&logoColor=white)](https://colab.research.google.com/github/MinaElHanash/gemstone-classification-cv/blob/main/notebooks/01_baseline_paper_reproduction.ipynb)
[![Read Draft Paper](https://img.shields.io/badge/Paper-IEEE_Draft_PDF-a855f7?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](papers/draft_paper_elhanash_naem_2026.pdf)
[![License: MIT](https://img.shields.io/badge/License-MIT-64748b?style=for-the-badge)](LICENSE)

> **Authors:** Mina Shohdy ElHanash & Sherif Emad Naem  
> **Course:** ECE465 · Signal Processing for Multimedia (Supervised by Dr. Mohamed Atef)  
> **Baseline Audited:** Chow & Reyes-Aldasoro, *"Automatic Gemstone Classification Using Computer Vision"*, *Minerals* 12(1), 60 (2022)

---

## View Without Downloading Anything

| Resource | Zero-Install Browser Link |
| :--- | :--- |
| **Interactive Animated Presentation (71 Slides)** | [Launch Live Web Presentation (GitHub Pages)](https://minaelhanash.github.io/gemstone-classification-cv/) |
| **IEEE Two-Column Draft Paper (8 Pages)** | [Read Draft Paper PDF](papers/draft_paper_elhanash_naem_2026.pdf) |
| **Original Reference Paper (Chow 2022)** | [Read Original Paper PDF](papers/original_paper_chow_2022.pdf) |
| **Contribution Notebook (Blind Gate + Fine-Tuned CNNs)** | [Open in Google Colab](https://colab.research.google.com/github/MinaElHanash/gemstone-classification-cv/blob/main/notebooks/02_blind_dual_pipeline_and_cnns.ipynb) · [View on GitHub](notebooks/02_blind_dual_pipeline_and_cnns.ipynb) |
| **Baseline Paper Reproduction Notebook** | [Open in Google Colab](https://colab.research.google.com/github/MinaElHanash/gemstone-classification-cv/blob/main/notebooks/01_baseline_paper_reproduction.ipynb) · [View on GitHub](notebooks/01_baseline_paper_reproduction.ipynb) |

---

## Why This Project Exists (The Forensic Audit)

When we reproduced the 68-class gemstone classification benchmark of Chow & Reyes-Aldasoro (2022) line-by-line from the official repository (`hybchow/gems`), we uncovered **two critical bottlenecks**:

1. **Test-Time Label-Dependent Segmentation (Oracle Leakage):** The baseline hardcoded the 68 classes into 52 HSV-Saturation classes and 16 Grayscale classes—meaning choosing the segmentation branch at test time required **already knowing the ground-truth gemstone label**. Furthermore, our 466-image audit exposed three code-versus-text discrepancies (EXIF rotation tags, single-axis Gaussian smoothing, and a corner-summing mask-flip rule that completely inverted `amber_28`).
2. **Under-Adapted Frozen Deep Networks:** The paper's ResNet-50 kept all convolutional blocks frozen on oracle-masked, uncropped images (despite the Discussion text stating unmasked training), stalling at **63.38% Top-1** (below both classical Random Forest at 69.37% and the best human gemmologist at 66.90%).

---

## Our Two-Pillar Contribution

### Pillar 1 — 100% Label-Free Blind Dual-Pipeline & 3-Layer Quality Gate
Every raw RGB image runs blindly through **both** 11-step Otsu branches in parallel (Grayscale + HSV Saturation) and selects the winning mask solely from deterministic image-domain physics—**zero class labels ever touched**:
- **Layer 1 (Geometric Sanity Bounds):** Foreground area $\in [0.03, 0.92]$ and outer border contact $\le 0.35$.
- **Layer 2 (Equal-Weight Physics Quality Score):** $Q(M) = \frac{1}{3}(S_{\text{contrast}} + S_{\text{edge}} + S_{\text{solid}})$ combining CIELAB $\Delta E$ separation, 1-px Sobel perimeter alignment, and area-weighted primary-component solidity.
- **Layer 3 (Safety Fallback + Tight Crop):** Deterministic 5-iteration GrabCut fallback (`0 / 284` triggered on test) followed by **+10% padded tight bounding-box cropping** to maximize facet detail inside `224×224` CNN inputs.

![Blind Dual-Pipeline Diagnostics](figures/segmentation_diagnostics.png)

### Pillar 2 — Selectively Unfrozen CNNs & Validation-Locked 50/50 Soft-Vote
- **Selective Unfreezing:** Preserves low-level ImageNet edge/color filters while unfreezing upper semantic blocks—**ResNet-50** (`layer3 + layer4`) and **EfficientNet-B0** (`features[5:]`)—with `Dropout(0.3)` heads.
- **Gemstone-Safe Training Discipline:** `AdamW` with **10× differential learning rates** (`1.5e-4` backbone / `1.5e-3` head), `CosineAnnealingLR`, label smoothing (`0.1`), inverse-frequency `WeightedRandomSampler`, and **hue-preserving augmentations (deliberately omitting `ColorJitter`)**.
- **Zero-Parameter Ensemble:** 50/50 softmax average locked strictly on a stratified 15% validation split (`85.34%` Val Top-1 vs. `84.04%` ResNet-50 / `82.74%` EfficientNet-B0).

---

## Headline Benchmark (284 Unseen Test Images · 68 Classes)

| System / Pipeline | Label-Free Test? | Top-1 (%) | Correct | Top-5 (%) | Macro F1 (%) | Clf. Test Time |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Best Human Gemmologist (Chow 2022) | Yes | 66.90% | 190 / 284 | — | — | 175 min |
| Paper Frozen ResNet-50 (Masked, Audited) | **No (Oracle)** | 63.38% | 180 / 284 | 91.55% | — | 4.52 s |
| Paper Oracle Random Forest (522-d) | **No (Oracle)** | 69.37% | 197 / 284 | 94.37% | — | 0.017 s |
| Our Blind Quality Gate + RF (522-d) | **Yes** | 65.14% | 185 / 284 | 94.37% | 64.32% | 0.036 s |
| Our Frozen ResNet-50 (Raw RGB + WRS) | **Yes** | 71.13% | 202 / 284 | 91.55% | — | 1.05 s |
| Our Blind Gate + Unfrozen ResNet-50 | **Yes** | 79.93% | 227 / 284 | 96.13% | 78.97% | 1.15 s |
| Our Blind Gate + Unfrozen EfficientNet-B0 | **Yes** | 76.76% | 218 / 284 | 94.72% | 75.81% | 1.12 s |
| **Our Blind Gate + CNN Soft-Vote (Winner)** | **Yes** | **79.93%** | **227 / 284** | **96.83%** | **79.49%** | **2.27 s** |

- **95% Wilson Confidence Interval:** `79.93%` (`74.89% – 84.17%`)
- **Fair Contribution Gain:** **+8.80 pp** over our own frozen ResNet-50 reproduction (**+16.55 pp** over the published masked run)
- **End-to-End Speedup vs. Best Human Expert:** **~87× faster** (~120.7 s including blind segmentation vs. 10,500 s; ~4,635× faster classifier-only)
- **Overall Error Reduction vs. Blind RF:** **99 → 57 errors (−42.4%)**, eliminating errors on 5 of the 10 hardest lookalike pairs

![Ablation Benchmark](figures/ablation_benchmark.png)

### End-to-End Zero-Label Live Inference Demo
![Live Blind Inference on Unseen Emerald](figures/live_demo_emerald.png)

---

## Repository Structure

```text
gemstone-classification-cv/
├── docs/                                         # GitHub Pages root — live animated 71-slide deck
│   ├── index.html
│   ├── css/  js/  slides/  assets/  vendor/
├── notebooks/
│   ├── 01_baseline_paper_reproduction.ipynb      # Faithful baseline + forensic deviation audit
│   └── 02_blind_dual_pipeline_and_cnns.ipynb     # Blind 3-Layer Gate + Unfrozen CNN Soft-Vote
├── papers/
│   ├── original_paper_chow_2022.pdf              # Chow & Reyes-Aldasoro (Minerals, 2022)
│   └── draft_paper_elhanash_naem_2026.pdf        # Our 8-page IEEE-style scientific paper
├── figures/                                      # High-resolution result & diagnostic plates
├── requirements.txt
└── LICENSE
```

## Quick Start (Local)

```bash
git clone https://github.com/MinaElHanash/gemstone-classification-cv.git
cd gemstone-classification-cv
pip install -r requirements.txt
```

To preview the animated presentation locally, simply open `docs/index.html` in any modern browser (no build step required; press `O` for slide overview, `P` for presenter notes, `F` for fullscreen).
