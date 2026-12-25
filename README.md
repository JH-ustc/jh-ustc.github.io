# Just Hugging · 个人主页

[中文首页](index.html) · [English](en.html) · [磁场演示](coil/index.html)

解压后用浏览器打开 `index.html` 即可预览。网站使用静态 HTML，不需要安装 Ruby、Jekyll 或 Node.js。图片、样式、英文字体和磁场演示均可离线使用。论文 PDF、原始数据和源代码链接指向 GitHub，需要联网。

## 修改内容

- `index.html` 和 `en.html` 分别是中文、英文主页。修改个人资料时请同步更新两个文件的标题、简介和左栏。
- `#interests`、`#news` 和 `#projects` 分别对应研究兴趣、近期动态和项目。新增项目时可以复制现有的 `<li>` 条目，替换文字、图片和链接。
- `assets/img/avatar.jpg` 是头像。保持文件名不变即可替换，建议使用正方形图片。
- `assets/css/home.css` 管理本站的字体、颜色和移动端布局。原主题样式保留在 `style.css` 和 `publications.css`。
- `coil/` 包含双语演示页，两种语言共用 `coil.js` 中的计算和绘图逻辑。

## 发布

站点可以直接托管在 GitHub Pages。发布时将本目录内的文件放在所选发布源的根目录，保留 `.nojekyll` 和相对路径。账户主页使用仓库名 `jh-ustc.github.io`。详见 [GitHub Pages 中文指南](https://docs.github.com/zh/pages/quickstart)。

## 来源

- 以 [Minimal Light 的静态版](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80/html_source_file) 为基础，使用其双栏布局、颜色和论文列表样式。
- 个人资料与头像来自 [JH-ustc](https://github.com/JH-ustc)。项目见 [helmholtz-coil-spacing](https://github.com/JH-ustc/helmholtz-coil-spacing) 和 [mini-agent](https://github.com/JH-ustc/mini-agent)。
- [磁场演示](https://github.com/JH-ustc/helmholtz-coil-spacing/tree/main/demo) 采用原项目的数值算法，增加了英文版和移动端布局。
- 字体使用 Crimson Pro，GitHub 图标来自 Octicons。主题、字体、图标和演示代码各自的许可文本保存在 `licenses/` 下。
