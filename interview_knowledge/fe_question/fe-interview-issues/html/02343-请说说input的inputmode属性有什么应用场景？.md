---
id: "fe-2343"
title: "请说说input的inputmode属性有什么应用场景？"
issue_number: 2343
issue_url: "https://github.com/haizlin/fe-interview/issues/2343"
labels: ["html"]
created_at: "2020-05-07T20:36:52Z"
direction: "frontend"
category: "html"
---

# 请说说input的inputmode属性有什么应用场景？

## 题目原文（来自 Issue #2343）

第388天 请说说input的inputmode属性有什么应用场景？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

inputmode 全局属性 是一个枚举属性，它提供了用户在编辑元素或其内容时可能输入的数据类型的提示。它可以是以下值：<br /><br />"none"<br />无虚拟键盘。在应用程序或者站点需要实现自己的键盘输入控件时很有用。<br />"text"<br />使用用户本地区域设置的标准文本输入键盘。<br />"decimal"<br />小数输入键盘，包含数字和分隔符（通常是“ . ”或者“ , ”），设备可能也可能不显示减号键。<br />"numeric"<br />数字输入键盘，所需要的就是0到9的数字，设备可能也可能不显示减号键。<br />"tel"<br />电话输入键盘，包含0到9的数字、星号（*）和井号（#）键。表单输入里面的电话输入通常应该使用 &lt;input type="tel"&gt; 。<br />"search"<br />为搜索输入优化的虚拟键盘，比如，返回键可能被重新标记为“搜索”，也可能还有其他的优化。<br />"email"<br />为邮件地址输入优化的虚拟键盘，通常包含"@"符号和其他优化。表单里面的邮件地址输入应该使用 &lt;input type="email"&gt; 。<br />"url"<br />为网址输入优化的虚拟键盘，比如，“/”键会更加明显、历史记录访问等。表单里面的网址输入通常应该使用 &lt;input type="url"&gt; 。<br />如果没有设置这个属性，它的默认值是 "text"，表明使用本地的标准文本输入键盘。

---
