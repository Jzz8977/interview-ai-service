---
id: "fe-1714"
title: "html5怎样和Native App进行交互？"
issue_number: 1714
issue_url: "https://github.com/haizlin/fe-interview/issues/1714"
labels: ["html"]
created_at: "2019-12-30T20:36:24Z"
direction: "frontend"
category: "html"
---

# html5怎样和Native App进行交互？

## 题目原文（来自 Issue #1714）

第259天 html5怎样和Native App进行交互？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@Wyt-GitHub8000，0 👍）

HTML5 可以和 Native App 进行交互，主要有以下几种方式：

使用 URL Scheme（应用程序 URL），通过浏览器或 Web 页面打开 Native App，并传递参数或数据。例如，点击一个按钮或链接，可以跳转到 Native App 并传递数据。

使用 JavaScript Bridge，即在 Native App 中内嵌一个 Web View，并通过 JavaScript Bridge 在 Native App 和 Web View 之间进行双向通信。通过 JavaScript Bridge，Web 页面可以调用 Native App 中的方法，Native App 也可以通过 JavaScript Bridge 在 Web 页面中执行 JavaScript 代码。

使用原生插件，即 Native App 中集成 HTML5 插件，并通过插件在 Native App 和 Web 页面之间进行交互。例如，Native App 中可以调用 HTML5 插件中的方法，HTML5 插件也可以调用 Native App 中的方法。

使用 Web Worker 和消息机制，即通过 Web Worker 在后台线程中处理数据，并通过消息机制将结果传递给 Native App。这种方式适合处理较为复杂的数据计算和处理任务。

总的来说，HTML5 和 Native App 的交互方式很多，具体要选择哪种方式取决于具体的业务场景和需求。在实际开发中，我们可以根据具体的需求和技术方案，灵活选择和应用不同的交互方式，从而优化应用性能和用户体验。

---
