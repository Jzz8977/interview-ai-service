---
id: "fe-2118"
title: "使用npm安装模块时，如何选择--save和--save-dev？"
issue_number: 2118
issue_url: "https://github.com/haizlin/fe-interview/issues/2118"
labels: ["NodeJs"]
created_at: "2020-03-23T00:55:18Z"
direction: "frontend"
category: "nodejs"
---

# 使用npm安装模块时，如何选择--save和--save-dev？

## 题目原文（来自 Issue #2118）

使用npm安装模块时，如何选择--save和--save-dev？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

--save：将保存配置信息到pacjage.json的dependencies节点中。

--save-dev：将保存配置信息到pacjage.json的devDependencies节点中。

dependencies：运行时的依赖，发布后，即生产环境下还需要用的模块

devDependencies：开发时的依赖。里面的模块是开发时用的，发布时用不到它。

---

### 答案 2（@jjeejj，0 👍）

看这个依赖是干嘛使用的了。 如果只是开发依赖，生产环境使用不到就使用 --save-dev了，然后在部署生产环境的时候 执行 npm i --production 就不会安装 devDependencies 的依赖了

---
