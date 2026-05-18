---
id: "fe-1612"
title: "请解释下href=\"javascript:void(0)\"和href=\"#\"的区别是什么？"
issue_number: 1612
issue_url: "https://github.com/haizlin/fe-interview/issues/1612"
labels: ["html"]
created_at: "2019-12-06T20:36:56Z"
direction: "frontend"
category: "html"
---

# 请解释下href="javascript:void(0)"和href="#"的区别是什么？

## 题目原文（来自 Issue #1612）

第235天 请解释下href="javascript:void(0)"和href="#"的区别是什么？
#588
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@cxwht，0 👍）

一个是执行函数，一个是跳转链接，执行函数的可以return一个false 使跳转或者其他事件被阻止

---

### 答案 2（@zhaofeipeter，0 👍）

"#" 包含了一个位置信息，默认的锚是#top 也就是网页的上端。<br />而javascript:void(0), 仅仅表示一个死链接。<br />在页面很长的时候会使用 # 来定位页面的具体位置，格式为：# + id。<br />如果你要定义一个死链接请使用 javascript:void(0) 。<br />实例<br />&lt;a href="javascript:void(0);"&gt;点我没有反应的!&lt;/a&gt;<br />&lt;a href="#pos"&gt;点我定位到指定位置!&lt;/a&gt;<br />&lt;br&gt;<br />...<br />&lt;br&gt;<br />&lt;p id="pos"&gt;尾部定位点&lt;/p&gt;

---
