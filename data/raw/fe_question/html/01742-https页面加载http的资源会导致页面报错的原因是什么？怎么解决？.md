---
id: "fe-1742"
title: "https页面加载http的资源会导致页面报错的原因是什么？怎么解决？"
issue_number: 1742
issue_url: "https://github.com/haizlin/fe-interview/issues/1742"
labels: ["html"]
created_at: "2020-01-06T20:36:28Z"
direction: "frontend"
category: "html"
---

# https页面加载http的资源会导致页面报错的原因是什么？怎么解决？

## 题目原文（来自 Issue #1742）

第266天 https页面加载http的资源会导致页面报错的原因是什么？怎么解决？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@cxwht，0 👍）

https地址中，如果加载了http资源，浏览器将认为这是不安全的资源，将会默认阻止。
解决方法 ：
- h5页面中使用js自己加载协议情况，如在body onload='xx()', 在xx 方法中，根据需求加载资源
- 不写协议头 
例如 //xxx.com/xxx.js 这样的URL去引用静态资源

---

### 答案 2（@Wyt-GitHub8000，0 👍）

在 HTTPS 页面中加载 HTTP 资源（例如图片、脚本、样式表等）可能会导致浏览器报错或警告，因为这样做会引起混合内容（mixed content）问题。混合内容是指 HTTPS 页面同时加载了 HTTP 内容，这会使得原本安全的 HTTPS 连接变得不安全，攻击者可以通过篡改 HTTP 内容来实现窃取用户的敏感信息等攻击。

		为了解决混合内容问题，应该尽量避免在 HTTPS 页面中加载 HTTP 资源。可以通过以下方式来解决：
			1.将 HTTP 资源替换为 HTTPS 资源，这样可以避免混合内容问题，并提高页面的安全性。
			2.将 HTTP 资源下载到本地并使用相对路径引用，这样可以避免浏览器的警告，但是这种方式会使得页面加载速度变慢。
			3.在服务器上设置 HTTPS 资源的代理，将 HTTPS 请求转发到 HTTP 请求。这种方式可以解决混合内容问题，但是需要在服务器上进行设置，不方便管理。
		总之，在开发 HTTPS 页面时，应该尽量避免在页面中加载 HTTP 资源，以提高页面的安全性。

---
