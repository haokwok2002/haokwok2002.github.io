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


## 本地预览与维护

使用 Python 在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后打开 [本地预览](http://127.0.0.1:8000/)。页面使用浏览器原生 ES 模块，需要通过 HTTP 打开。

- 在 `content.js` 维护双语经历、项目、研究与兴趣。简历资料截至 2026 年 9 月。
- 在 `view.js` 修改版块布局和文案，`app.js` 管理交互，`style.css` 管理主题和响应式布局。
- 简历入口已撤下，`resume/` 中的 PDF 单独保留。
- 用 Node.js 22.12 或更新版本运行 `node --test tests/site.test.mjs` 检查两种语言的导航、资源和项目详情。

## 发布

审阅并提交修改后，在 main 分支用 Git Bash 运行 `bash deploy.sh`，或手动运行 `git push origin main`。脚本只推送已提交的内容，不会重建仓库或强制推送。

GitHub Pages 使用 Jekyll 构建时，`_config.yml` 排除整个 `resume/` 目录。直接托管整个目录、本地预览、Git 仓库和历史提交仍可能提供原文件。
