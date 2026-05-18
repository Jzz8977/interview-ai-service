---
id: "fe-1383"
title: "HTML5如何唤醒APP？"
issue_number: 1383
issue_url: "https://github.com/haizlin/fe-interview/issues/1383"
labels: ["html"]
created_at: "2019-10-17T20:36:15Z"
direction: "frontend"
category: "html"
---

# HTML5如何唤醒APP？

## 题目原文（来自 Issue #1383）

第185天 HTML5如何唤醒APP？

## 社区答案（2 条评论）

### 答案 1（@vkboo，6 👍）

* 有以下几种方式
    - URL Scheme：最常见
    - Intent: // ：Android
    - Universal Link ： iOS， 通过传统的 HTTP 链接即可打开 APP
* 唤醒途径
    - iframe的src
    - a标签的src
    - window.location
* 参考资料: [链接](https://juejin.im/post/5b7efb2ee51d45388b6af96c)
* 附一个[URL Scheme大全](https://blog.csdn.net/dkq972958298/article/details/52954195)

---

### 答案 2（@Mikerui，0 👍）

url scheme，不过微信里面不支持，微信把这个禁用了

---
