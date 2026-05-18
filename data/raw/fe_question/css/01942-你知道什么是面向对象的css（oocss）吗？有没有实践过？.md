---
id: "fe-1942"
title: "你知道什么是面向对象的css（oocss）吗？有没有实践过？"
issue_number: 1942
issue_url: "https://github.com/haizlin/fe-interview/issues/1942"
labels: ["css"]
created_at: "2020-02-20T20:38:49Z"
direction: "frontend"
category: "css"
---

# 你知道什么是面向对象的css（oocss）吗？有没有实践过？

## 题目原文（来自 Issue #1942）

第311天 你知道什么是面向对象的css（oocss）吗？有没有实践过？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@carrie-xin，1 👍）

oocss(Object Oriented CSS)不是一种技术也不是一种语言，它是一种css的书写方法，其核心是用最简单的方式编写最整洁的css代码，使代码更具重用性、可维护性和可拓展性。
OOCSS的两条主要准则：
1.结构和皮肤分离;
2.容器和内容分离;

比如一些常用的字体大小、padding、margin值等可以封装为公共样式，html中引用多个类似的类名达到UI效果，减少特性css的代码量
`.text-12{
    font-size: 12px;
}
.text-14{
    font-size: 14px;
}
.text-16{
    font-size: 16px;
}`

---

### 答案 2（@longhui520，0 👍）

 ```html
   1. oocss 将样式从内容抽离出来，使得样式不依赖内容
   2. oocss 抽离出一些公共样式
   ```

---

### 答案 3（@forever-z-133，0 👍）

在我观念中就是不断继承原子类来书写 CSS。
https://www.npmjs.com/package/common-scss-mixin
```scss
.someClass {
  @include pos-top(fixed); /* 顶部定位 */
  @include flex-row(); /* flex 行且垂直居中 */
  @include padding-row(); /* 两边加上 15px 的内边距 */
  @include child-gap-right(); /* 子元素之间间隙为 10px */
  @include border-bottom(); /* 底部毛细线 */
}
.otherClass .xx {
  @extend .someClass;
}
```

---
