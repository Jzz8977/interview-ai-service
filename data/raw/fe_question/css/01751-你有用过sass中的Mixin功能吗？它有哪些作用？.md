---
id: "fe-1751"
title: "你有用过sass中的Mixin功能吗？它有哪些作用？"
issue_number: 1751
issue_url: "https://github.com/haizlin/fe-interview/issues/1751"
labels: ["css"]
created_at: "2020-01-08T20:37:27Z"
direction: "frontend"
category: "css"
---

# 你有用过sass中的Mixin功能吗？它有哪些作用？

## 题目原文（来自 Issue #1751）

第268天 你有用过sass中的Mixin功能吗？它有哪些作用？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@SXX19950910，3 👍）

1.混合用法
2.函数用法
```scss
1. @mixin ellipsis-one {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
 .test {
   @inculde ellipsis-one;
 }

2. @mixin hoverColor ($color, $deepColor) {
    color: $color;
    cursor: pointer;
    &:hover {
       color: $deepColor;
   }
}
.test {
 @inculde hoverColor(#555, #333);
}

```

---

### 答案 2（@forever-z-133，0 👍）

诶嘿嘿嘿，打波广告，只有 mixin 方法的样式工具库。
https://www.npmjs.com/package/common-scss-mixin

---
