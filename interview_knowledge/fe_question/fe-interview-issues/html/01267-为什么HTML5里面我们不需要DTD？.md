---
id: "fe-1267"
title: "为什么HTML5里面我们不需要DTD？"
issue_number: 1267
issue_url: "https://github.com/haizlin/fe-interview/issues/1267"
labels: ["html"]
created_at: "2019-09-27T20:47:42Z"
direction: "frontend"
category: "html"
---

# 为什么HTML5里面我们不需要DTD？

## 题目原文（来自 Issue #1267）

第165天 为什么HTML5里面我们不需要DTD？

## 社区答案（2 条评论）

### 答案 1（@wwqin，0 👍）

先说一下什么是DTD或者说我们为什么在html5之前需要使用DTD
下面是DTD的作用：
- 通过 DTD，您的每一个 XML 文件均可携带一个有关其自身格式的描述。
- 通过 DTD，独立的团体可一致地使用某个标准的 DTD 来交换数据。
- 应用程序也可使用某个标准的 DTD 来验证从外部接收到的数据。

首先在html4中是基于SGML所以需要对DTD进行引用，而html5是全新的不基于SGML所以不必对DTD进行引用，只需要告诉浏览器这是html5就好

---

### 答案 2（@vkboo，0 👍）

* HTML5 不基于 SGML，因此不需要对DTD进行引用，但是需要doctype来规范浏览器的行为（让浏览器按照它们应该的方式来运行）；而HTML4.01基于SGML,所以需要对DTD进行引用，才能告知浏览器文档所使用的文档类型。

* XML是可扩展标记语言是未来网页语言的发展方向，可能会替代HTML，他和HTML都是由SGML延伸转变而来的，你可以理解SGML是最早的版本，但现在已经淘汰不用了

---
