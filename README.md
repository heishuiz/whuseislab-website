# Li Lab of Seismology

[whuseislab.com](https://whuseislab.com/) · 武汉大学地球与空间科学技术学院 · 李江涛课题组

网站使用 Astro 和 Tailwind CSS 构建。组员可以在 GitHub 上直接编辑，也可以请 AI 帮忙。提交前请看[协作指南](CONTRIBUTING.md)。

## 用 AI 更新个人简介

把方括号里的内容换成自己的信息，发给能访问仓库的 AI 编程助手。

> 请阅读这个仓库的 README.md 和 CONTRIBUTING.md。我是 [英文名]，请用下面的材料更新我的英文简介，只改我的个人文件，保留姓名、链接和论文列表。不要补写我没提供的经历。先给我看修改前后的差异和本地预览，等我确认后再从我的 Fork 向原仓库的 main 提交 PR。
>
> 简介材料：[研究方向、使用的数据和方法]

## 内容位置

| 内容 | 目录 |
| --- | --- |
| 成员 | [src/content/people](src/content/people) |
| 论文 | [src/content/publications](src/content/publications) |
| 生活与新闻 | [src/content/gallery](src/content/gallery) |
| 学习资源 | [src/content/resources](src/content/resources) |
| 网站信息与导航 | [src/data/site.ts](src/data/site.ts) |

## 本地运行

使用 Node.js 22.16.0。在项目根目录首次运行 `npm ci` 安装依赖，之后用 `npm run dev` 启动预览，打开终端显示的网址。

## 来源

网站基于 [Lab Website Template](https://github.com/bchcohenlab/lab-website-template)，保留原 [MIT 许可证](LICENSE)。照片、文章和第三方资料的使用请与相应权利人确认。校园地图数据来自 [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ResearchGate 图标来自 [Simple Icons](https://github.com/simple-icons/simple-icons)。
