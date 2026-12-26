# Li Lab of Seismology

[whuseislab.com](https://whuseislab.com/) · 武汉大学地球与空间科学技术学院 · 李江涛课题组

网站使用 Astro 和 Tailwind CSS 构建。更新个人简介、论文和活动请看[组员协作指南](CONTRIBUTING.md)。

## 本地运行

使用 Node.js 22.16.0，在项目根目录运行下面两条命令。

```sh
npm ci
npm run dev
```

浏览器打开终端显示的本地地址。运行 `npm run build` 生成静态网站，输出目录为 `dist/`。

## 内容位置

| 内容 | 目录 |
| --- | --- |
| 成员 | [src/content/people](src/content/people) |
| 论文 | [src/content/publications](src/content/publications) |
| 生活与新闻 | [src/content/gallery](src/content/gallery) |
| 学习资源 | [src/content/resources](src/content/resources) |
| 网站信息与导航 | [src/data/site.ts](src/data/site.ts) |

## 来源

网站基于 [Lab Website Template](https://github.com/bchcohenlab/lab-website-template)，保留原 [MIT 许可证](LICENSE)。照片、文章和第三方资料的使用请与相应权利人确认。校园地图数据来自 [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ResearchGate 图标来自 [Simple Icons](https://github.com/simple-icons/simple-icons)。
