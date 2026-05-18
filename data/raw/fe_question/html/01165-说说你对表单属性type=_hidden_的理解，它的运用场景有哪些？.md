---
id: "fe-1165"
title: "说说你对表单属性type=\"hidden\"的理解，它的运用场景有哪些？"
issue_number: 1165
issue_url: "https://github.com/haizlin/fe-interview/issues/1165"
labels: ["html"]
created_at: "2019-09-07T20:37:04Z"
direction: "frontend"
category: "html"
---

# 说说你对表单属性type="hidden"的理解，它的运用场景有哪些？

## 题目原文（来自 Issue #1165）

第145天 说说你对表单属性type="hidden"的理解，它的运用场景有哪些？

## 社区答案（2 条评论）

### 答案 1（@haoolii，3 👍）

存CSRF token，防止CSRF攻擊

---

### 答案 2（@cxwht，1 👍）

来自网络：
1 隐藏域在页面中对于用户是不可见的，在表单中插入隐藏域的目的在于收集或发送信息，以利于被处理表单的程序所使用。浏览者单击发送按钮发送表单的时候，隐藏域的信息也被一起发送到服务器。 

2 有些时候我们要给用户一信息，让他在提交表单时提交上来以确定用户身份，如sessionkey，等等．当然这些东西也能用cookie实现，但使用隐藏域就简单的多了．而且不会有浏览器不支持，用户禁用cookie的烦恼。 

3 有些时候一个form里有多个提交按钮，怎样使程序能够分清楚到底用户是按那一个按钮提交上来的呢？我们就可以写一个隐藏域，然后在每一个按钮处加上οnclick="document.form.command.value="xx""然后我们接到数据后先检查command的值就会知道用户是按的那个按钮提交上来的。 

4 有时候一个网页中有多个form，我们知道多个form是不能同时提交的，但有时这些form确实相互作用，我们就可以在form中添加隐藏域来使它们联系起来。 

5 javascript不支持全局变量，但有时我们必须用全局变量，我们就可以把值先存在隐藏域里，它的值就不会丢失了。

---
