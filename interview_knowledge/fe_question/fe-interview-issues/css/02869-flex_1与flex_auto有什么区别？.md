---
id: "fe-2869"
title: "flex:1与flex:auto有什么区别？"
issue_number: 2869
issue_url: "https://github.com/haizlin/fe-interview/issues/2869"
labels: ["css"]
created_at: "2020-09-05T20:37:44Z"
direction: "frontend"
category: "css"
---

# flex:1与flex:auto有什么区别？

## 题目原文（来自 Issue #2869）

第509天 flex:1与flex:auto有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@censek，0 👍）

```css
div{
    flex: auto;
}
/* 等同于 */
div{
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: auto;
}
```
```css
div{
    flex: 1;
}
/* 等同于 */
div{
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 0%;
}
```

---
