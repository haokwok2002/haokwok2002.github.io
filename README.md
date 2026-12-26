<div align="center">

# Guo Hao | 郭浩

**M.Eng @ Zhejiang University · Former Algorithm Intern @ Alimama (May 2026 – September 15, 2026)**

[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:haokwok2002@163.com)
[![GitHub](https://img.shields.io/badge/GitHub-6E40C9?style=flat-square&logo=github&logoColor=white)](https://github.com/haokwok2002)
[![Kaggle](https://img.shields.io/badge/Kaggle-20BEFF?style=flat-square&logo=kaggle&logoColor=white)](https://www.kaggle.com/haokwok2002)
[![Portfolio](https://img.shields.io/badge/Portfolio-C9A96E?style=flat-square&logo=safari&logoColor=white)](https://haokwok2002.github.io)

### Tech Stack

![Python](https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/-PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white)
![Transformers](https://img.shields.io/badge/-Transformers-FFD21E?style=flat-square&logo=huggingface&logoColor=black)
![LangChain](https://img.shields.io/badge/-LangGraph-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![TensorFlow](https://img.shields.io/badge/-TensorFlow-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)
![C++](https://img.shields.io/badge/-C/C++-00599C?style=flat-square&logo=cplusplus&logoColor=white)
![MATLAB](https://img.shields.io/badge/-MATLAB-0076A8?style=flat-square&logo=mathworks&logoColor=white)
![Linux](https://img.shields.io/badge/-Linux-FCC624?style=flat-square&logo=linux&logoColor=black)
![Git](https://img.shields.io/badge/-Git-F05032?style=flat-square&logo=git&logoColor=white)
![Docker](https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

## 西湖版个人主页

[中文首页](https://haokwok2002.github.io/) · [English](https://haokwok2002.github.io/en/) · [项目记录](https://haokwok2002.github.io/#work)

中文和英文各有一份首页与六篇项目详情。页面由 Node.js 生成，GitHub Pages 从 `main` 分支根目录发布。

| 路径 | 用途 |
| --- | --- |
| `index.html`、`en/`、`projects/` | 生成的双语首页和项目详情，请在源码中编辑 |
| `src/content.mjs`、`src/build.mjs` | 双语内容、页面结构、域名与站点地图 |
| `src/art.mjs`、`src/desk-light.mjs` | 西湖日夜插画选取与书桌光影 |
| `src/examples.mjs`、`src/figures.mjs` | 项目示例与图解 |
| `assets/` | 浏览器脚本、分段滚动与样式 |
| `images/`、`fonts/`、`audio/` | 插画、照片、字体及其许可、背景音乐 |
| `bg/` | 保留的旧版图片 |
| `tests/` | 双语页面、资源与交互测试 |
| `resume/` | 简历存档，已从 Jekyll 构建中排除 |

## 维护主页

1. 在仓库根目录用 Node.js 22.12 或更新版本执行 `node src/build.mjs` 生成静态页面，无需安装依赖。
2. 执行 `node --test tests/site.test.mjs tests/art.test.mjs tests/experience.test.mjs` 核对页面与资源。
3. 执行 `python src/preview.py` 并打开[本地预览](http://127.0.0.1:8000/)。按 Ctrl+C 结束。
4. 将源码与生成的页面一起提交到 `main`，用 `git push origin main` 发布。

本地预览和 Jekyll 构建都排除了 `resume/`。已提交的文件仍可从 Git 历史中访问。
