---
id: "fe-1877"
title: "说下你对css样式的这几个属性值initial、inherit、unset、revert的理解"
issue_number: 1877
issue_url: "https://github.com/haizlin/fe-interview/issues/1877"
labels: ["css"]
created_at: "2020-02-08T18:01:02Z"
direction: "frontend"
category: "css"
---

# 说下你对css样式的这几个属性值initial、inherit、unset、revert的理解

## 题目原文（来自 Issue #1877）

第299天 说下你对css样式的这几个属性值initial、inherit、unset、revert的理解
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@cxwht，0 👍）

initial（初始）、inherit（继承）、unset（未设置）、revert（还原）
inherit可以继承父级元素的属性，initial则是不继承
unset - 表示如果该属性默认可继承，则值为inherit，否则值为initial
revert - 表示样式表中定义的元素属性的默认值。若用户定义样式表中显式设置，则按此设置；否则，按照浏览器定义样式表中的样式设置；否则，等价于unset 。
来自[简书](jianshu.com/p/e8e6f251aeee)


其实前两个我还是理解的 后面两个其实不太理解

---
