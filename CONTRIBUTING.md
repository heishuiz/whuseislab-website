# 组员如何更新网站

## 修改个人简介

1. 登录 GitHub，在[成员目录](src/content/people)打开自己的英文名文件，点击铅笔图标。若页面提示 Fork，按提示创建个人副本。
2. 在第二条 `---` 分隔线下方空一行，写一段英文简介。可以介绍自己的研究问题、数据和方法。
3. 点击 **Preview** 检查文字。选择 **Commit changes**，保存到新分支或个人副本，然后向项目的 `main` 分支发起 **Pull Request**。
4. 在合并请求里说明改了什么。维护者核对并合并后，到 [People](https://whuseislab.com/people/) 查看更新。

文件名决定个人页网址。上方的 `nameZh` 是中文名，`name` 是匹配论文的英文署名。只改简介时保留这些字段。

## 其他更新

- **头像**　把裁好的正方形 WebP 放在 [people 图片目录](src/assets/people)，更新本人资料的 `headshot`。
- **论文**　补充[论文记录](src/content/publications)时附上 DOI 和出版社页面。`year` 填引用年份，`sortDate` 填首次在线日期，只核实到月份时写 `YYYY-MM`。
- **生活与新闻**　参考[已有活动](src/content/gallery)，照片放在 [gallery 图片目录](src/assets/gallery)。填写活动日期，英文标题和 `caption` 保持一致，可用 `url` 添加报道链接。

只提交获准公开、已移除定位信息的展示图。原图、内部组会资料和密钥留在仓库外。

维护者合并前检查文件差异，运行 `npm run build` 和 `npm run astro -- check`。修改英文名时请一并核对个人页的论文列表。
