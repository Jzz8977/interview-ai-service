---
id: "fe-1686"
title: "canvas怎么兼容IE9以下版本？"
issue_number: 1686
issue_url: "https://github.com/haizlin/fe-interview/issues/1686"
labels: ["html"]
created_at: "2019-12-23T20:36:35Z"
direction: "frontend"
category: "html"
---

# canvas怎么兼容IE9以下版本？

## 题目原文（来自 Issue #1686）

第252天 canvas怎么兼容IE9以下版本？

[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@Wyt-GitHub8000，0 👍）

Canvas 是 HTML5 中的一个新特性，因此在 IE9 以下的浏览器中不支持 Canvas。如果需要在这些浏览器中使用 Canvas，可以考虑使用 Flash 或者 Silverlight 等技术来替代。

另外，也可以使用第三方库来实现 Canvas 的兼容性，例如：

ExplorerCanvas：这是一个开源的 JavaScript 库，可以在 IE6、IE7、IE8 中实现 Canvas 的功能。该库可以将 Canvas 的绘制命令转换为 VML（矢量标记语言）命令，从而在 IE 中实现 Canvas 的效果。

FlashCanvas：这是一个商业的 JavaScript 库，也可以在 IE6、IE7、IE8 中实现 Canvas 的功能。该库使用 Flash 技术来实现 Canvas 的效果，可以将 Canvas 的绘制命令转换为 Flash 的绘制命令。

使用这些库可以在 IE9 以下的浏览器中实现 Canvas 的兼容性，但是需要注意的是，这些库的效率可能不如原生的 Canvas，而且需要额外的加载时间和安装插件的步骤，因此需要根据实际情况进行选择。

---
