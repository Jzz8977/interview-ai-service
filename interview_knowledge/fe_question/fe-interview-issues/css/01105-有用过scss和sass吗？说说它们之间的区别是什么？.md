---
id: "fe-1105"
title: "有用过scss和sass吗？说说它们之间的区别是什么？"
issue_number: 1105
issue_url: "https://github.com/haizlin/fe-interview/issues/1105"
labels: ["css"]
created_at: "2019-08-23T20:31:59Z"
direction: "frontend"
category: "css"
---

# 有用过scss和sass吗？说说它们之间的区别是什么？

## 题目原文（来自 Issue #1105）

第130天 有用过scss和sass吗？说说它们之间的区别是什么？

## 社区答案（2 条评论）

### 答案 1（@gyd1997，0 👍）

sass和scss其实是一样的css预处理语言，其后缀名是分别为 .sass和.scss两种。

SASS版本3.0之前的后缀名为.sass，而版本3.0之后的后缀名.scss。

两者是有不同的，继sass之后scss的编写规范基本和css一致，sass时代是有严格的缩进规范并且没有‘{}’和‘；’。而scss则和css的规范是一致的。

---

### 答案 2（@Konata9，0 👍）

> SCSS 是 Sass 3 引入新的语法，其语法完全兼容 CSS3，并且继承了 Sass 的强大功能。也就是说，任何标准的 CSS3 样式表都是具有相同语义的有效的 SCSS 文件。

个人角度来说 `scss` 更加像是 CSS 的强化版，除了保留了 CSS 的语法外，增加了许多预处理器的功能。比如变量、mix-in、if 判断等功能。学习 `scss` 基本可以认为是零成本。

参考文档：[Saas 中文文档 SCSS 与 Sass 异同](http://sass.bootcss.com/docs/scss-for-sass-users/)


---
