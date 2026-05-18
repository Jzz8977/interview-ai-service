---
id: "fe-2435"
title: "怎样在`<pre>`标签内不转义<和>符号（原样输出html标签）？"
issue_number: 2435
issue_url: "https://github.com/haizlin/fe-interview/issues/2435"
labels: ["html"]
created_at: "2020-05-27T20:36:35Z"
direction: "frontend"
category: "html"
---

# 怎样在`<pre>`标签内不转义<和>符号（原样输出html标签）？

## 题目原文（来自 Issue #2435）

第408天 怎样在`<pre>`标签内不转义<和>符号（原样输出html标签）？
#1157
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@MaoFan3，0 👍）

将HTML代码嵌入到<script type='text/html' style='display:block'></scipt>中
<pre>
	<script type="text/html" style="display: block;">
		<div>哈哈哈</div>
		<h4>dfdfd</h4>
	</script>
</pre>

---

### 答案 2（@forever-z-133，0 👍）

上面的还得加上 `white-space: pre;` 之类的才能还原换行和缩进。
真是个有趣的办法，手里的 `&lt;` 和 `&#60;` 突然就不香了。

---
