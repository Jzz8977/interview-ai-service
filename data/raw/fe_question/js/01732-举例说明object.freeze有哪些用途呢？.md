---
id: "fe-1732"
title: "举例说明object.freeze有哪些用途呢？"
issue_number: 1732
issue_url: "https://github.com/haizlin/fe-interview/issues/1732"
labels: ["js"]
created_at: "2020-01-03T20:39:40Z"
direction: "frontend"
category: "js"
---

# 举例说明object.freeze有哪些用途呢？

## 题目原文（来自 Issue #1732）

第263天 举例说明object.freeze有哪些用途呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@cxwht，0 👍）

`Object.freeze() ` 方法可以冻结一个对象或数组。 可以提升性能。
它和const 完全不同

---

### 答案 2（@xiaoqiangz，0 👍）

该方法可以冻结一个对象。一个被冻结的对象再也不能被修改；冻结了一个对象则不能向这个对象添加新的属性，不能删除已有属性，不能修改该对象已有属性的可枚举性、可配置性、可写性，以及不能修改已有属性的值。此外，冻结一个对象后该对象的原型也不能被修改。

---
