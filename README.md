<div align="center">

<img src="./docs/assets/icon.png" alt="Canvas Bridge PS" width="84" height="84" />

# Canvas Bridge PS

**给 Coser 后期、人像摄影、插画与日常修图党做的 Photoshop AI 局部修图小伴侣**

[![国内镜像站](https://img.shields.io/badge/国内镜像站-免代理高速直连-10b981?style=for-the-badge)](https://1j8rgqux2ygtj.space.mcode.cn)
[![官网](https://img.shields.io/badge/官网-GitHub%20Pages-6366f1?style=for-the-badge)](https://skyblueeelabs.github.io/Canvas-Bridge-PS-Releases/)
[![最新版本](https://img.shields.io/github/v/release/skyblueeelabs/Canvas-Bridge-PS-Releases?style=for-the-badge&color=0ea5e9&label=GitHub%20Release)](https://github.com/skyblueeelabs/Canvas-Bridge-PS-Releases/releases/latest)
[![国内高速镜像](https://img.shields.io/badge/国内高速下载-Gitee%20镜像-c71d23?style=for-the-badge)](https://gitee.com/skyblueee_1024/Canvas-Bridge-PS-Releases/releases)

</div>

---

> 本仓库仅用于发布安装包、双源更新清单与产品官网（GitHub Pages），不含源代码。  
> 国内网络推荐直接访问 **国内镜像站**：[https://1j8rgqux2ygtj.space.mcode.cn](https://1j8rgqux2ygtj.space.mcode.cn)（无需代理高速打开，页面自动对接 Gitee 国内直链下载最新版）。

## 真机界面预览

<p align="center">
  <img src="./docs/assets/real-workbench.png" alt="宽屏双栏工作台真实截图" width="100%" />
</p>

| 窄窗伴侣模式（贴身不挡 PS 图层） | 历史收藏分组（常用配方一键复用） | 供应商管理（12 家官方图标 + 一键刷新） |
| :---: | :---: | :---: |
| <img src="./docs/assets/real-companion.png" alt="窄窗伴侣模式真实截图" width="100%" /> | <img src="./docs/assets/real-history.png" alt="历史收藏分组真实截图" width="100%" /> | <img src="./docs/assets/real-suppliers.png" alt="供应商管理真实截图" width="100%" /> |

## 核心功能

- **🎯 0 像素误差精准回贴 & 自动置入当前图层上方**：不管清 Coser 假发碎毛、去漫展穿帮、局部改美甲/美瞳/发色，还是人像皮肤微修与静物修补，300 DPI 高清图也能闭环自校准贴回 `Δx=0, Δy=0` 新图层，并自动归位到当前选中图层正上方（含图层组内），自动保留原蚂蚁线选区。
- **⚡ 零拷贝极速引擎 & 144Hz 对比舞台**：内置 `cbimg` 零拷贝图片协议与毫秒级高速 PNG 捕获；对比弹窗与宽屏工作台支持 144Hz 丝滑拖动分割线、滚轮 100%–500% 缩放平移、**按住空格眨眼对比原图** 与 `Alt+1~4` 快捷回贴。
- **🧲 相对位置帧级锁定跟随 PS**：拖到顺手位置一键锁住，基于 Windows 原生 `SetWinEventHook` 实时跟随 PS 移动缩放，不遮挡右侧图层面板；拉宽窗口自动切换双栏工作台；支持选区变化实时推送与可选自动预捕获。
- **🔌 多云端 + RunningHub + 本地 SD WebUI / Forge 全兼容**：内置 12+ 主流厂商、RunningHub 官方端点、各类 OpenAI / Gemini 中转以及本地 SD（多 LoRA 权重、采样器、调度器、CLIP 跳过、VAE、高清修复 Hires.fix），支持工作台顶部实时余额显示；本机 DPAPI 加密，支持导出/导入跨电脑迁移。
- **🗂️ 清晰度序号归档、收藏分组与自动清理**：生成图按 `001_<模型名>_<1K|2K|4K>.png` 归档，可选配对保存 `*_选区.png`；支持自定义收藏分组与到期自动清理（默认 30 天，自动保护收藏目录）。
- **🚀 双官网 + 国内直连自动更新**：支持 Gitee 国内镜像优先 + GitHub 兜底，minisign 签名校验一键升级。

## 官网与下载入口

| 入口 | 地址 | 适用场景 |
| :--- | :--- | :--- |
| **🌐 国内镜像站（推荐）** | https://1j8rgqux2ygtj.space.mcode.cn | 国内网络免代理直开，展示产品介绍、真机截图并自动拉取 Gitee 最新直链安装包 |
| **🌐 官网（GitHub Pages）** | https://skyblueeelabs.github.io/Canvas-Bridge-PS-Releases/ | 海外或代理网络访问，对接 GitHub Releases 官方下载 |
| **⚡ Gitee 国内高速下载** | https://gitee.com/skyblueee_1024/Canvas-Bridge-PS-Releases/releases | 国内直连下载签名 NSIS 安装包与校验文件 |
| **📦 GitHub Releases** | https://github.com/skyblueeelabs/Canvas-Bridge-PS-Releases/releases/latest | 完整版本历史、NSIS 安装包与便携版下载 |

### 快速上手

1. 前往上方 **国内镜像站** 或 **官网** 下载最新 `Canvas-Bridge-PS_<版本>_x64-setup.exe`（~4.5 MB，无需管理员权限，默认装在 `D:\Canvas Bridge PS`）。
2. 启动软件点击顶部「一键安装桥接插件」（支持 Photoshop **2025 / 26.0+** 及保留 UXP 的版本）。
3. 重启 Photoshop，在 **增效工具 → Canvas Bridge 桥接器** 打开面板，填入自己的 API Key（或连接本地 SD）即可开修。
