---
id: "fe-1506"
title: "你知道什么是PAJAX吗？它和AJAX有什么区别？它的应用场景有哪些？"
issue_number: 1506
issue_url: "https://github.com/haizlin/fe-interview/issues/1506"
labels: ["js"]
created_at: "2019-11-10T20:40:21Z"
direction: "frontend"
category: "js"
---

# 你知道什么是PAJAX吗？它和AJAX有什么区别？它的应用场景有哪些？

## 题目原文（来自 Issue #1506）

第209天 你知道什么是PAJAX吗？它和AJAX有什么区别？它的应用场景有哪些？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@Joachim-M，5 👍）

1.Pajax是jQuery的一个插件，Pjax即pushState + Ajax，是实现无刷新Ajax加载并解决浏览器前进和后退问题的一个开源实现。
2.pajax结合pushState和ajax技术， 不需要重新加载整个页面就能从服务器加载Html到你当前页面，这个ajax请求会有永久链接、title并支持浏览器的回退/前进按钮。
3.当你点击一个站内的链接的时候， 不是做页面跳转， 而是只是站内页面刷新。 刷新页面的同时， 浏览器地址栏位上面的地址也是会更改， 用浏览器的回退功能也能够回退到上一个页面。

---

### 答案 2（@xiaoqiangz，0 👍）

> 



---
