---
id: "fe-2762"
title: "css加载会阻塞DOM树解析吗？"
issue_number: 2762
issue_url: "https://github.com/haizlin/fe-interview/issues/2762"
labels: ["css"]
created_at: "2020-08-10T20:38:25Z"
direction: "frontend"
category: "css"
---

# css加载会阻塞DOM树解析吗？

## 题目原文（来自 Issue #2762）

第483天 css加载会阻塞DOM树解析吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@rookieery，0 👍）

加载CSS文件阻塞了，原则上会阻塞页面的显示，但是浏览器可以有自己的容错机制，例如下载超时后，均采用user-agent stylesheet 默认样式进行渲染就可以啦，虽然丑点，但是内容在HTML都显示出来，甚至如果没有默认样式直接就不使用css，但是页面的HTML仍然都会显示出来

---

### 答案 2（@Alex-Li2018，0 👍）

css加载不会阻塞dom tree的解析,但是回阻塞生成render tree进而影响页面布局;防止阻塞的页面布局的办法:
1. 压缩css资源
2. 使用CDN
3. 缓存

---

### 答案 3（@Atrongant，0 👍）

不会，浏览器渲染的第一个步骤就是生成dom树，第二个步骤才是解析css样式表

---
