# 参与网站建设

欢迎补充论文和活动、整理学习资料、分享科研代码，也欢迎修正错字或改进网页功能。

## 改哪里

| 想做的事 | 从这里开始 |
| --- | --- |
| 更新论文 | 参考[已有论文](src/content/publications)，附上 DOI 或出版社链接。`year` 填引用年份，`sortDate` 填首次在线日期，只核实到月份时写 `YYYY-MM`。 |
| 发布新闻或活动 | 在[活动目录](src/content/gallery)填写日期、英文标题和同名 `caption`，照片放在[相册目录](src/assets/gallery)。 |
| 更新成员资料 | 编辑[成员文件](src/content/people)，简介写在第二条 `---` 下方。保留文件名和英文署名，避免影响个人页链接和论文匹配。 |
| 分享教程或工具 | 在[学习资源](src/content/resources)中补充说明和链接。 |
| 改进网站功能 | 页面在 [src/pages](src/pages)，通用组件在 [src/components](src/components)，样式在 [src/styles](src/styles)。 |

## 分享科研代码

小脚本可以上传到 [public/resources](public/resources)，再在相关教程中加上下载链接。例如，仓库中的 [example.sbatch](public/resources/example.sbatch) 在网页上的地址是 `/resources/example.sbatch`。在教程里说明脚本用途、运行环境和一条示例命令。

已有独立仓库的项目可以直接在[软件与工具](src/content/resources/software-tools.md)中添加项目链接和简短介绍。

## 添加教程

在 [学习资源目录](src/content/resources) 新建一个英文短文件名的 Markdown 文件，例如 `my-tool.md`。用下面的内容开头，正文可以直接用中文。

```md
---
title: 我的工具
description: 用一行话介绍工具的用途
section: software
---

这里写使用方法。
```

`software` 归入软件与工具，`notes` 归入论文与会议笔记。不用填 `order`，网站会自动在对应栏目列出新文章。也可以在栏目正文中用 `[我的工具](/resources/my-tool/)` 指定链接位置。

## 提交修改

1. 点击 **Fork** 创建个人副本。已有副本先同步原仓库的 `main`，再新建分支。
2. 在 GitHub 上编辑文件或用 **Add file → Upload files** 上传文件。也可以请 AI 在个人副本里修改，提交前检查改动和预览。
3. 从个人分支向原仓库的 `main` 发起 **Pull Request**（PR），写明改了什么、如何验证。网页改动可以附截图，脚本可以附运行结果。维护者审核合并后，官网会自动更新。

仓库公开可见。提交前请确认有权分享这些内容，去掉照片定位信息、密钥和私人路径。原图、内部组会资料和未公开数据不要上传或发给 AI。
