---
id: "fe-3068"
title: "以前我们都提倡把css通过外部引入，但现在使用webpack时往往会和html打包在一起？这是为什么呢？"
issue_number: 3068
issue_url: "https://github.com/haizlin/fe-interview/issues/3068"
labels: ["css"]
created_at: "2020-10-16T20:37:29Z"
direction: "frontend"
category: "css"
---

# 以前我们都提倡把css通过外部引入，但现在使用webpack时往往会和html打包在一起？这是为什么呢？

## 题目原文（来自 Issue #3068）

第550天 以前我们都提倡把css通过外部引入，但现在使用webpack时往往会和html打包在一起？这是为什么呢？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@zxw94FE，0 👍）

在以前，为了使页面的样式与结构分离，一般都会将 CSS 文件通过外部链接的方式引入 HTML 文件中。这样可以使页面结构与样式分离，易于维护和修改，同时也能减小 HTML 文件的大小，加速页面的加载速度。

然而，在使用 Webpack 打包项目时，将 CSS 打包进 JS 文件中可以带来以下好处：

减少网络请求：将 CSS 文件打包进 JS 文件中后，页面只需要请求一个 JS 文件即可获取所有需要的资源，减少了网络请求的次数，加快了页面的加载速度。

优化加载顺序：将 CSS 打包进 JS 文件中可以优化资源的加载顺序。如果将 CSS 文件通过外部链接的方式引入，浏览器需要在下载 CSS 文件后才能开始解析 HTML 文件，而将 CSS 文件打包进 JS 文件中可以让浏览器先下载 JS 文件并开始解析 HTML 文件，提高了页面的渲染速度。

方便使用各种工具：将 CSS 打包进 JS 文件中，可以方便地使用各种工具对 CSS 进行压缩、转换、优化等处理，从而进一步提高页面的性能。

因此，现在在使用 Webpack 打包项目时，将 CSS 打包进 JS 文件中已经成为一种常见的做法。当然，如果需要将 CSS 文件与 JS 文件分离，也可以通过配置 Webpack 来实现。

---
