---
id: "fe-1097"
title: "说说visibility属性的collapse属性值有什么作用？在不同浏览器下有什么区别？"
issue_number: 1097
issue_url: "https://github.com/haizlin/fe-interview/issues/1097"
labels: ["css"]
created_at: "2019-08-21T20:48:08Z"
direction: "frontend"
category: "css"
---

# 说说visibility属性的collapse属性值有什么作用？在不同浏览器下有什么区别？

## 题目原文（来自 Issue #1097）

第128天 说说visibility属性的collapse属性值有什么作用？在不同浏览器下有什么区别？

## 社区答案（2 条评论）

### 答案 1（@goldfishh，1 👍）

设置visibility: collapse后对于普通元素来说跟visibility: hidden效果一样，隐藏元素，且占用空间
但对于一些table元素，比如row、columu、group，效果则跟display: none一样，隐藏元素，但不占空间
但这些效果会随着浏览器底层实现不同而改变：
1. 在Chrome下，visibility: collapse都与visibility: hidden没有什么区别，即仍会占用空间
2. 在火狐浏览器、Opera里，使用collapse值的效果就如它的字面意思：table的行会消失，它的下面一行会补充它的位置，不占用空间。
3. 在IE即使设置了visibility: collapse，还是会显示元素。

---

### 答案 2（@xxf1996，0 👍）

`visibility: collapse`对于表格的**行（组）或列（组）元素**来说就相当于`display: none`，而对于**其它元素**则相当于`visibility: hidden`；

---
