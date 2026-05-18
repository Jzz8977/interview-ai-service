---
id: "fe-2023"
title: "你知道`<a>`标签的target属性规定在何处打开链接文档吗？"
issue_number: 2023
issue_url: "https://github.com/haizlin/fe-interview/issues/2023"
labels: ["html"]
created_at: "2020-03-08T21:01:57Z"
direction: "frontend"
category: "html"
---

# 你知道`<a>`标签的target属性规定在何处打开链接文档吗？

## 题目原文（来自 Issue #2023）

第328天 你知道`<a>`标签的target属性规定在何处打开链接文档吗？

作者：Huanglj108

[我也要出题](http://web.haizlin.cn/interview/)

那你知道有4个保留的目标名称用作特殊的文档重定向操作都是哪些？分别是什么作用？

## 社区答案（2 条评论）

### 答案 1（@alanhe421，3 👍）

1. _self 自身打开，效果即跳转
2. _blank 新开标签页打开
3. _parent 父
4. _top 顶级

我们常用的恐怕一般只有2种，_blank,_self

另外有个细节是为什么链接是a标签，而不是b,c呢，因为a means anchor,锚点

---

### 答案 2（@longhui520，0 👍）

 - _self  默认。在相同的框架中打开被链接文档。
 - -blank 在新窗口中打开被链接文档。
 - _parent 在父框架集中打开被链接文档。
 - _top 在整个窗口中打开被链接文档。
 - framename 在指定框架名中打开链接文档(没有框架集时，打开标签页并标记为framename，
   再次打开时，在对应标记的标签页中打开)
 - [参考资料](https://www.w3school.com.cn/tags/att_a_target.asp)

---
