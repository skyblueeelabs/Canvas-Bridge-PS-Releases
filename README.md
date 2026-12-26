<div align="center">

<img src="./docs/assets/icon.png" alt="Canvas Bridge PS" width="88" height="88" />

# Canvas Bridge PS

**面向 Windows Photoshop（2025 / 26.0+）的 0 像素误差 AI 局部修图与图层回贴伴侣**

[![官网与介绍](https://img.shields.io/badge/官方网站-GitHub%20Pages-6366f1?style=for-the-badge)](https://skyblueeelabs.github.io/Canvas-Bridge-PS-Releases/)
[![最新版本](https://img.shields.io/github/v/release/SkyblueeeLabs/Canvas-Bridge-PS-Releases?style=for-the-badge&color=06b6d4&label=GitHub%20Release)](https://github.com/SkyblueeeLabs/Canvas-Bridge-PS-Releases/releases/latest)
[![国内高速镜像](https://img.shields.io/badge/国内高速下载-Gitee%20镜像-c71d23?style=for-the-badge)](https://gitee.com/skyblueee_1024/Canvas-Bridge-PS-Releases/releases)

</div>

---

> **提示**：本仓库仅用于公开发布安装包、自动更新清单（`latest.json`）及产品官网（GitHub Pages），不含项目源代码。

<p align="center">
  <img src="./docs/assets/showcase-hero.jpg" alt="Canvas Bridge PS 与 Photoshop 协同工作示例" width="100%" />
</p>

## 下载安装

| 下载渠道 | 推荐场景 | 入口 |
| :--- | :--- | :--- |
| **产品官网（推荐）** | 查看功能介绍 + 自动获取最新双源直链 | [访问 Canvas Bridge PS 官网](https://skyblueeelabs.github.io/Canvas-Bridge-PS-Releases/) |
| **Gitee 国内高速镜像** | 中国大陆网络直连高速下载 | [前往 Gitee Releases](https://gitee.com/skyblueee_1024/Canvas-Bridge-PS-Releases/releases) |
| **GitHub 官方 Releases** | 海外网络 / 查看完整附件与便携版 | [前往 GitHub Releases](https://github.com/SkyblueeeLabs/Canvas-Bridge-PS-Releases/releases/latest) |

## 核心特性

### 🎯 0 像素误差闭环回贴 & 锁形保边
<p align="center">
  <img src="./docs/assets/showcase-precision.jpg" alt="0px 局部精修对比示例" width="100%" />
</p>

- **免疫 300 DPI 偏移**：缩放与像素平移解耦，4 轮实测步进自校准收敛至 `Δx=0, Δy=0, Δw=0, Δh=0`，日志实时可查。
- **无损选区保护**：回贴前自动暂存活动选区至临时通道，完成后原样恢复蚂蚁线。
- **锁形保边 + 局部修图润饰**：默认开启防变形/保轮廓/保原画风约束，内置 8 套高频修图预设。

### 🖥️ 窄窗轻伴侣 ↔ 宽屏双栏工作台
<p align="center">
  <img src="./docs/assets/showcase-workbench.jpg" alt="Canvas Bridge PS 宽屏双栏工作台" width="100%" />
</p>

- **相对位置锁定跟随 PS**：拖到顺手位置一键锁定，按比例跟随 PS 移动缩放，不遮挡图层面板。
- **12+ 官方品牌 AI 供应商**：内置 OpenAI、Google Gemini、阿里云百炼、火山方舟、智谱、硅基流动、腾讯混元、DeepSeek、Kimi、MiniMax、美团 LongCat、小米 MiMo 官方图标与配置，兼容任意 OpenAI / Gemini 中转。
- **收藏与历史分组**：出图卡片一键星标收藏好用的提示词与模型组合，支持自定义分组与关键词检索，收藏永久保留不被清理。
- **安全与自动更新**：本机 API Key 通过 Windows DPAPI 加密，支持便携 JSON 导出/导入跨电脑迁移；内置 minisign 签名校验，支持 Gitee / GitHub 双源自动更新。

## 快速上手

1. 下载并运行 `Canvas-Bridge-PS_<版本>_x64-setup.exe`（当前用户安装，无需管理员权限，默认落盘 `D:\Canvas Bridge PS`）。
2. 启动软件，点击顶部引导「一键安装桥接插件」（便携版 PS 可手动指定目录）。
3. 重启 Photoshop（需 **2025 / 26.0+** 且保留 UXP 运行时），在 **增效工具 → Canvas Bridge 桥接器** 打开面板即可使用。
