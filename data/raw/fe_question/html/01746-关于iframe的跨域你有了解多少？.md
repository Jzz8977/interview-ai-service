---
id: "fe-1746"
title: "关于iframe的跨域你有了解多少？"
issue_number: 1746
issue_url: "https://github.com/haizlin/fe-interview/issues/1746"
labels: ["html"]
created_at: "2020-01-07T20:36:51Z"
direction: "frontend"
category: "html"
---

# 关于iframe的跨域你有了解多少？

## 题目原文（来自 Issue #1746）

第267天 关于iframe的跨域你有了解多少？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@DuanHuaRong，0 👍）

有两种情况吧。同主域，不同子域跨域；不同主域跨域


---

### 答案 2（@Wyt-GitHub8000，0 👍）

当一个网页中包含一个来自另一个域名下的 iframe 时，由于浏览器的同源策略（Same Origin Policy）的限制，父页面的 JavaScript 无法直接访问子页面中的 DOM 元素，反之亦然。这种情况被称为跨域。

		要实现 iframe 中页面与父页面之间的通信，可以使用一些方法：
		window.postMessage：该方法可以在不同的窗口之间发送消息，包括不同域的窗口，但需要两个窗口都知道对方窗口的引用。可以通过在 iframe 中嵌入一个脚本来让 iframe 的窗口引用传递到父窗口。

		location.hash：该方法可以通过改变 iframe 中的 URL 的 hash 值来实现与父页面的通信。由于 hash 值的改变不会刷新页面，所以可以实现较为流畅的通信。

		document.domain：如果父页面和子页面的域名只是在主机名上有所不同（如，父页面的域名为 a.example.com，子页面的域名为 b.example.com），可以通过将它们的 document.domain 设置为相同的值来实现跨域通信。

		JSONP：在 iframe 中引入一个使用 JSONP 技术的 JavaScript 文件，从而实现与父页面之间的通信。

		需要注意的是，使用这些方法时需要确保在实现跨域通信的同时不会引入安全漏洞。

---
