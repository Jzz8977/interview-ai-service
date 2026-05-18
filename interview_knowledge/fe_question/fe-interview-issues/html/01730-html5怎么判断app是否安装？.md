---
id: "fe-1730"
title: "html5怎么判断app是否安装？"
issue_number: 1730
issue_url: "https://github.com/haizlin/fe-interview/issues/1730"
labels: ["html"]
created_at: "2020-01-03T20:36:18Z"
direction: "frontend"
category: "html"
---

# html5怎么判断app是否安装？

## 题目原文（来自 Issue #1730）

第263天 html5怎么判断app是否安装？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@cxwht，0 👍）

例如，打开微信 是用了微信自己的 wechat://xxxx 这样类似http/https的协议，来打开。支付宝是alipay，其他的应用都有不同的自己的协议头，通过这样的链接来唤醒APP。如果打不开就能判断是否安装该APP

---

### 答案 2（@bowencool，0 👍）

> 例如，打开微信 是用了微信自己的 wechat://xxxx 这样类似http/https的协议，来打开。支付宝是alipay，其他的应用都有不同的自己的协议头，通过这样的链接来唤醒APP。如果打不开就能判断是否安装该APP

那怎么知道打不打得开呢

---

### 答案 3（@Cyrusky，0 👍）

个人感觉HTML5是判断不了的。
但是像上面说的，可以直接用协议头来打开。如果是在Android下，协议是在Activity中定义的，直接打开协议的话，部分App如果安装了，是可以直接打开的，否则将会打开指定的页面，比如下载页面之类的。

---

### 答案 4（@Wyt-GitHub8000，0 👍）

在 HTML5 中，可以使用 Link 元素的 rel 属性和 Application Cache API 来判断应用程序是否安装。下面分别介绍这两种方法：

使用 rel 属性
可以通过在 head 中添加一个 link 标签来检测应用程序是否已安装。这个方法的原理是通过判断 link 元素的 rel 属性值是否为 “alternate” 以及是否指定了 manifest 属性。如果 link 元素的 rel 属性值为 “alternate” 且指定了 manifest 属性，则表示应用程序已安装。反之，则表示应用程序未安装。

<head>
  <link rel="manifest" href="manifest.json">
</head>
使用 Application Cache API
可以通过 JavaScript 中的 Application Cache API 来判断应用程序是否已安装。这个方法的原理是通过检查 applicationCache 对象的 status 属性值。如果 status 的值为 0，则表示应用程序未安装，反之则表示已安装。

if (window.applicationCache.status === 0) {
  console.log('应用程序未安装');
} else {
  console.log('应用程序已安装');
}
需要注意的是，这两种方法都不能完全准确地判断应用程序是否已安装，因为用户可能会手动删除应用程序或清除浏览器缓存。

---
