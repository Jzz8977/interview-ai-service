---
id: "fe-1089"
title: "说说你对hasLayout的理解，触发hasLayout的方式有哪些？"
issue_number: 1089
issue_url: "https://github.com/haizlin/fe-interview/issues/1089"
labels: ["css"]
created_at: "2019-08-19T20:34:16Z"
direction: "frontend"
category: "css"
---

# 说说你对hasLayout的理解，触发hasLayout的方式有哪些？

## 题目原文（来自 Issue #1089）

第126天 说说你对hasLayout的理解，触发hasLayout的方式有哪些？

## 社区答案（2 条评论）

### 答案 1（@xxf1996，0 👍）

> haslayout是IE7以下浏览器的特有属性。

所以这个属性现在还有什么作用吗？

参考文档：[CSS魔法堂：hasLayout原来是这样!](https://www.cnblogs.com/fsjohnhuang/p/5291166.html)

---

### 答案 2（@EmiyaYang，0 👍）

hasLayout可理解为是IE7以及更旧版本的BFC。
跟BFC一样，hasLayout不能直接通过属性进行设置，而是需要一定的触发条件。具体条件可在进行向下兼容时再查阅相关资料，无需过多记忆。

---
