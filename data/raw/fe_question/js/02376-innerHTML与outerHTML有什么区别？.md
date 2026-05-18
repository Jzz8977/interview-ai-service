---
id: "fe-2376"
title: "innerHTML与outerHTML有什么区别？"
issue_number: 2376
issue_url: "https://github.com/haizlin/fe-interview/issues/2376"
labels: ["js"]
created_at: "2020-05-14T00:55:35Z"
direction: "frontend"
category: "js"
---

# innerHTML与outerHTML有什么区别？

## 题目原文（来自 Issue #2376）

第365天 innerHTML与outerHTML有什么区别？

备注：有善于发现的朋友发现第365天少了js和软技能的题（大意了），特补发下！感谢！

[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@jsThin，0 👍）

`<div id="test"><h5>就是喜欢你</h5></div>`

`document.getElementById("test").innerHTML //<h5>就是喜欢你</h5>
 document.getElementById("test").outHTML    //<div id="test"><h5>就是喜欢你</h5></div>
`

---

### 答案 2（@bozaigao，0 👍）

innerHTML获取的是对应id里面的html字符串，而outerHTML获取的是对应id包括子节点的html字符串。

---
