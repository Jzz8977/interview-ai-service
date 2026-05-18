---
id: "fe-2188"
title: "pjax和ajax的区别是什么？"
issue_number: 2188
issue_url: "https://github.com/haizlin/fe-interview/issues/2188"
labels: ["js"]
created_at: "2020-04-03T20:39:48Z"
direction: "frontend"
category: "js"
---

# pjax和ajax的区别是什么？

## 题目原文（来自 Issue #2188）

第354天 pjax和ajax的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

pjax 是一个 jQuery 插件，它通过 ajax 和 pushState 技术提供了极速的（无刷新 ajax 加载）浏览体验，并且保持了真实的地址、网页标题，浏览器的后退（前进）按钮也可以正常使用。
pjax 的工作原理是通过 ajax 从服务器端获取 HTML，在页面中用获取到的 HTML 替换指定容器元素中的内容。然后使用 pushState 技术更新浏览器地址栏中的当前地址。以下两点原因决定了 pjax 会有更快的浏览体验：
不存在页面资源（js/css）的重复加载和应用；
如果服务器端配置了 pjax，它可以只渲染页面局部内容，从而避免服务器渲染完整布局的额外开销。

---
