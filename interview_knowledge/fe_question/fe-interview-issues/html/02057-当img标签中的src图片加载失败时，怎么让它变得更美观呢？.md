---
id: "fe-2057"
title: "当img标签中的src图片加载失败时，怎么让它变得更美观呢？"
issue_number: 2057
issue_url: "https://github.com/haizlin/fe-interview/issues/2057"
labels: ["html"]
created_at: "2020-03-13T20:36:08Z"
direction: "frontend"
category: "html"
---

# 当img标签中的src图片加载失败时，怎么让它变得更美观呢？

## 题目原文（来自 Issue #2057）

第333天 当img标签中的src图片加载失败时，怎么让它变得更美观呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@longhui520，0 👍）

   ```html
    <img src="images/logo.png" onerror="javascript:this.src='images/logoError.png';">
   ```
   - [参考文章](https://www.cnblogs.com/willingtolove/p/9544576.html)

---

### 答案 2（@forever-z-133，0 👍）

当默认图也失效，就会陷入死循环，需加变量计数，如果是 vue 的话用 `@error.once` 更妙。

在 onerror 给元素加个类名也阔以，这个就挺 nice 的。

使用定位而覆盖且层级 -1 的伪元素也是阔以的，但需要 img 定宽高。


---
