---
id: "fe-1478"
title: "如何使用js获取当前的url和来源的url？"
issue_number: 1478
issue_url: "https://github.com/haizlin/fe-interview/issues/1478"
labels: ["js"]
created_at: "2019-11-03T20:39:57Z"
direction: "frontend"
category: "js"
---

# 如何使用js获取当前的url和来源的url？

## 题目原文（来自 Issue #1478）

第202天 如何使用js获取当前的url和来源的url？

## 社区答案（3 条评论）

### 答案 1（@Pengjee，4 👍）

window.location.href
document.referrer

---

### 答案 2（@AnsonZnl，0 👍）

window.location.href

---

### 答案 3（@xgqfrms，0 👍）

# URL checker

https://developer.mozilla.org/en-US/docs/Web/API/Document/referrer

```js
document.referrer;
// "https://github.com/haizlin/fe-interview/labels/js"

window.location.href;
// "https://github.com/haizlin/fe-interview/issues/1478"

```

---
