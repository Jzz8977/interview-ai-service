---
id: "fe-2116"
title: "npm i和npm install有什么区别？"
issue_number: 2116
issue_url: "https://github.com/haizlin/fe-interview/issues/2116"
labels: ["NodeJs"]
created_at: "2020-03-23T00:54:01Z"
direction: "frontend"
category: "nodejs"
---

# npm i和npm install有什么区别？

## 题目原文（来自 Issue #2116）

npm i和npm install有什么区别？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

1. 用npm i安装的模块无法用npm uninstall删除，用npm uninstall i才卸载掉
2. npm i会帮助检测与当前node版本最匹配的npm包版本号，并匹配出来相互依赖的npm包应该提升的版本号
3. 部分npm包在当前node版本下无法使用，必须使用建议版本
4. 安装报错时intall肯定会出现npm-debug.log 文件，npm i不一定

---

### 答案 2（@FeelyChau，0 👍）

根据 NPM 文档来看，二者没有任何区别：

https://docs.npmjs.com/cli/v9/commands/npm-install

`npm i` 是 `npm install` 的别名。

---
