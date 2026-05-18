---
id: "fe-1441"
title: "解释下为什么css的reset不建议直接这么写：*{ margin:0; padding:0;}？"
issue_number: 1441
issue_url: "https://github.com/haizlin/fe-interview/issues/1441"
labels: ["css"]
created_at: "2019-10-25T20:38:31Z"
direction: "frontend"
category: "css"
---

# 解释下为什么css的reset不建议直接这么写：*{ margin:0; padding:0;}？

## 题目原文（来自 Issue #1441）

第193天 解释下为什么css的reset不建议直接这么写：*{ margin:0; padding:0;}？

## 社区答案（1 条评论）

### 答案 1（@yuanlin-L，1 👍）

1.*为通配符，使用通配符，即全局范围遍历，耗费浏览器效率，增大负荷；
2.会影响后面的设置的部分属性无效，例如：table设置的cellpadding，cellspacing。

---
