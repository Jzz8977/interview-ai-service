---
id: "fe-1157"
title: "请说说 `<pre>` 和 `<code>` 标签的区别？"
issue_number: 1157
issue_url: "https://github.com/haizlin/fe-interview/issues/1157"
labels: ["html"]
created_at: "2019-09-05T20:45:40Z"
direction: "frontend"
category: "html"
---

# 请说说 `<pre>` 和 `<code>` 标签的区别？

## 题目原文（来自 Issue #1157）

第143天 请说说 `<pre>` 和 `<code>` 标签的区别？

## 社区答案（3 条评论）

### 答案 1（@xxf1996，3 👍）

看了下谷歌浏览器关于这两个标签的用户样式：
- `<code>`：
```css
code {
    font-family: monospace;
}
```
- `<pre>`：
```css
pre {
    display: block;
    font-family: monospace;
    white-space: pre;
    margin: 1em 0px;
}
```
不难看出`code`标签仅仅是给文字设置了浏览器的默认等宽字体；而`pre`标签默认的`white-space`属性值是`pre`，即保留连续空白符；

---

### 答案 2（@LiunanYang，3 👍）

- pre标签是块级元素，code标签是行内元素
- pre的内容保留换行符和空格，code的内容不保留
单行代码用code，多行代码用pre

---

### 答案 3（@EchoWht，2 👍）

pre里的内容会保留换行符和空格，code里的不会保留

---
