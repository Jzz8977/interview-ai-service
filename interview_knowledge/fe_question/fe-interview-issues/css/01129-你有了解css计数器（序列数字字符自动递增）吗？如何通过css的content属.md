---
id: "fe-1129"
title: "你有了解css计数器（序列数字字符自动递增）吗？如何通过css的content属性实现呢？"
issue_number: 1129
issue_url: "https://github.com/haizlin/fe-interview/issues/1129"
labels: ["css"]
created_at: "2019-08-29T20:46:05Z"
direction: "frontend"
category: "css"
---

# 你有了解css计数器（序列数字字符自动递增）吗？如何通过css的content属性实现呢？

## 题目原文（来自 Issue #1129）

第136天 你有了解css计数器（序列数字字符自动递增）吗？如何通过css的content属性实现呢？

## 社区答案（1 条评论）

### 答案 1（@ajycc20，10 👍）

`counter-reset`:设置计数器  `counter-reset: count 0  /* 计数器从1开始 */`
`counter-increment`: 递增数值 `counter-increment: count 2  /* 用于count 每次递增2 */`
eg.
```html
<ul>
  <li>Item</li>
  <li>Item</li>
  <ul>
    <li>Item</li>
    <li>Item</li>
  </ul>
</ul>
````
```css
ul {
  counter-reset: count;
}
li::before {
  counter-increment: count;
  content: counters(count, '-')'.';
}
```
```bash
1.Item
2.Item
    2-1.Item
    2-2.Item
```


---
