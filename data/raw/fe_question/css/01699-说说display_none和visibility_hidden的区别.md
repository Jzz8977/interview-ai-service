---
id: "fe-1699"
title: "说说display:none和visibility:hidden的区别"
issue_number: 1699
issue_url: "https://github.com/haizlin/fe-interview/issues/1699"
labels: ["css"]
created_at: "2019-12-26T20:37:19Z"
direction: "frontend"
category: "css"
---

# 说说display:none和visibility:hidden的区别

## 题目原文（来自 Issue #1699）

第255天 说说display:none和visibility:hidden的区别
作者：cxwht
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@NicholasBaiYa，0 👍）

display:none dom对象不渲染。
visibility:hidden  隐藏但是dom对象渲染。

---

### 答案 2（@chenlian98，0 👍）

display:none 不占位置
visibility:hidden 占位置

---

### 答案 3（@Wyt-GitHub8000，0 👍）

显示方式：display: none 会完全移除元素，并且元素不再占据页面布局中的位置，也不会响应用户的事件；而 visibility: hidden 则只是将元素隐藏，元素仍然占据布局空间，而且会响应用户的事件。

计算方式：display: none 会使元素及其所有子元素的计算样式（如宽度、高度、边距、内边距等）失效，如果后面通过 JavaScript 重新将其显示出来，需要重新计算样式；而 visibility: hidden 不会影响元素及其子元素的计算样式，因此重新显示元素时不需要重新计算样式。

性能影响：display: none 比 visibility: hidden 的性能更好，因为它会将元素从渲染树中完全移除，减少了浏览器的工作量；而 visibility: hidden 则会在渲染树中保留元素的占位，增加了浏览器的工作量，尤其是对于复杂的页面或元素较多的情况下。

因此，如果需要完全移除元素，或者需要在元素隐藏时让其不占据布局空间，可以使用 display: none；如果只需要隐藏元素而不影响布局，可以使用 visibility: hidden。

---
