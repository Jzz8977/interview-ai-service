---
id: "fe-2452"
title: "html5的video如何附带字幕？"
issue_number: 2452
issue_url: "https://github.com/haizlin/fe-interview/issues/2452"
labels: ["html"]
created_at: "2020-05-31T20:36:41Z"
direction: "frontend"
category: "html"
---

# html5的video如何附带字幕？

## 题目原文（来自 Issue #2452）

第412天 html5的video如何附带字幕？

作者：hizhilin2013

[3+1官网](http://www.h-camel.com/index.html)

[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

&lt;video controls width="400" height="300"&gt;<br />    &lt;source src="../hangge.mp4" type="video/mp4"&gt;<br />    &lt;track src="hangge.vtt" srclang="zh" kind="subtitles" label="中文" default&gt;<br />    &lt;track src="hangge_en.vtt" srclang="en" kind="subtitles" label="English"&gt;<br />&lt;/video&gt;

---
