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

中英文各有一份首页和六篇项目详情。GitHub Pages 从 `main` 分支根目录发布。修改文字和页面结构时，从 [src/](src/) 开始。

| 要改的内容 | 文件位置 |
| --- | --- |
| 双语文案、经历和项目数据 | [src/content.mjs](src/content.mjs) |
| 页面结构、首页简介、域名和站点地图 | [src/build.mjs](src/build.mjs) |
| 项目示例与图解 | [src/projects/](src/projects/) |
| 中英文排版和中文断行提示 | [src/typography/](src/typography/) |
| 响应式选图、首屏占位、图标和书桌光影 | [src/art/](src/art/) |
| 样式、交互和分段滚动 | [style.css](assets/style.css)、[app.js](assets/app.js)、[sections.js](assets/sections.js) |
| 网站图标、首页分享图 | [assets/images/site/](assets/images/site/) |
| 西湖日夜封面 | [横版](assets/images/hero/landscape/) 和 [竖版](assets/images/hero/portrait/)，各自保留不同尺寸和 SVG 动画图层 |
| 个人照片、日常插画、页脚 | [profile/](assets/images/profile/)、[life/](assets/images/life/)、[footer/](assets/images/footer/) |
| 项目封面和详情图 | [assets/images/projects/](assets/images/projects/) 下按六个项目分组 |
| 旧版背景图和装饰图 | [assets/images/bg/](assets/images/bg/) 保留全部 14 个原文件 |
| 字体和许可、背景音乐 | [assets/fonts/](assets/fonts/)、[assets/audio/](assets/audio/) |

构建会重新生成双语首页（`index.html` 和 `en/index.html`）、项目详情（`projects/` 和 `en/projects/`）、`sitemap.xml` 和 `robots.txt`。直接编辑这些产物的改动会在下次构建时被覆盖。

## 维护主页

在仓库根目录运行以下命令。构建和[测试](tests/)使用 Node.js 22.12 或更新版本，预览使用 Python 3.9 或更新版本，均无需安装依赖。

```powershell
node src/build.mjs
node --test tests/*.test.mjs
python src/preview.py
```

打开[本地预览](http://127.0.0.1:8000/)，按 Ctrl+C 结束。发布时将源码、静态资源和生成页面一起提交到 `main`，再执行 `git push origin main`。

`resume/` 和 `Sites-Local/` 仅供本地使用。Git、预览服务和 Jekyll 构建均排除这两个目录。
