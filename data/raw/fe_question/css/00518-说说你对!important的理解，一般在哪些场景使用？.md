---
id: "fe-518"
title: "说说你对!important的理解，一般在哪些场景使用？"
issue_number: 518
issue_url: "https://github.com/haizlin/fe-interview/issues/518"
labels: ["css"]
created_at: "2019-06-28T20:34:19Z"
direction: "frontend"
category: "css"
---

# 说说你对!important的理解，一般在哪些场景使用？

## 题目原文（来自 Issue #518）

第74天 说说你对!important的理解，一般在哪些场景使用？

## 社区答案（4 条评论）

### 答案 1（@forever-z-133，1 👍）

使用场景好像几乎没有，还是调整权重比较好。

---

### 答案 2（@xiangshuo1992，0 👍）

!important 可以让样式的特指度最高，覆盖任何样式，而且本身不可被覆盖。
一般场景就是用来强制覆盖其他样式，用的比较少，不建议使用，因为别人没法覆盖这个样式，维护性比较。

---

### 答案 3（@smile-2008，0 👍）

> !important 可以让样式的特指度最高，覆盖任何样式，而且本身不可被覆盖。
> 一般场景就是用来强制覆盖其他样式，用的比较少，不建议使用，因为别人没法覆盖这个样式，维护性比较。



---

### 答案 4（@dugufck666，0 👍）

      .heart {
        position: relative;
        width: 100px !important;
        height: 90px !important;
      }
      .heart {
        width: 200px !important;
        height: 200px !important;
      }
important声明在后面的会覆盖前面的，谷歌浏览器中表现是这样

---
