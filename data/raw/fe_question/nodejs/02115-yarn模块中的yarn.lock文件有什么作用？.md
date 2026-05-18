---
id: "fe-2115"
title: "yarn模块中的yarn.lock文件有什么作用？"
issue_number: 2115
issue_url: "https://github.com/haizlin/fe-interview/issues/2115"
labels: ["NodeJs"]
created_at: "2020-03-23T00:53:42Z"
direction: "frontend"
category: "nodejs"
---

# yarn模块中的yarn.lock文件有什么作用？

## 题目原文（来自 Issue #2115）

yarn模块中的yarn.lock文件有什么作用？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

为了跨机器安装得到一致的结果，Yarn 需要比你配置在 package.json 中的依赖列表更多的信息。 Yarn 需要准确存储每个安装的依赖是哪个版本。
为了做到这样，Yarn 使用一个你项目根目录里的 yarn.lock 文件。这可以媲美其他像 Bundler 或 Cargo 这样的包管理器的 lockfiles。它类似于 npm 的 npm-shrinkwrap.json，然而他并不是有损的并且它能创建可重现的结果。

---
