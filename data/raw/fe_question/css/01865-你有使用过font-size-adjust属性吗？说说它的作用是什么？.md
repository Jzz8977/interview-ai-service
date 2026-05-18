---
id: "fe-1865"
title: "你有使用过font-size-adjust属性吗？说说它的作用是什么？"
issue_number: 1865
issue_url: "https://github.com/haizlin/fe-interview/issues/1865"
labels: ["css"]
created_at: "2020-02-05T20:38:58Z"
direction: "frontend"
category: "css"
---

# 你有使用过font-size-adjust属性吗？说说它的作用是什么？

## 题目原文（来自 Issue #1865）

第296天 你有使用过font-size-adjust属性吗？说说它的作用是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@NieShiyi，0 👍）

很少用。
实际应用场景：
**实际应用场景**

在指定字体时，出于安全考虑，人们通常会为一个元素指定多种字体，希望当首选字体不可用时，让浏览器自动使用备选字体。

如，以下样式将 Verdana 字体作为段落的首选字体，当 Verdana 字体不可用时，则使用 Georgia 字体，当 Georgia 字体不可用时，则使用 Times 字体：

    p {
    	font-family: Verdana, Georgia，Times;
    }

由于 Georgia 和 Times 字体比 Verdana 字体的 aspect 值要小，当使用备选字体时，必然会影响文本的易读性，甚至导致页面布局产生混乱。

为了避免这种情况，在CSS3中，新增加了 font-size-adjust属性。实际应用中，只需把 font-size-adjust属性的值，设置为首选字体的 aspect 值，就可以保证使用备选字体后，文本的显示尺寸不发生变化。

---
