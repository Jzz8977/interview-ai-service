---
id: "fe-1740"
title: "getelementbyId和queryselect平时经常使用哪一个？说说你的看法"
issue_number: 1740
issue_url: "https://github.com/haizlin/fe-interview/issues/1740"
labels: ["js"]
created_at: "2020-01-05T20:39:22Z"
direction: "frontend"
category: "js"
---

# getelementbyId和queryselect平时经常使用哪一个？说说你的看法

## 题目原文（来自 Issue #1740）

第265天 getelementbyId和queryselect平时经常使用哪一个？说说你的看法
作者：cxwht
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@wheatup，0 👍）

正常获取某个元素，用`querySelector`比较多，总不能给每个元素都上个id吧。

在操作表格时，用`getElementById`比较好，因为所有input都具有`id`属性，而且性能会比较高。

但两个方法功能和使用的场合不同，不能混为一谈。

---

### 答案 2（@cxwht，0 👍）

现在使用querySelector的较多，主要还是看场景，灵活应变

---

### 答案 3（@xiaoqiangz，0 👍）

都用，看业务场景。

---

### 答案 4（@Wyt-GitHub8000，0 👍）

getElementById和querySelector是两个不同的方法，而querySelectorAll和getElementsByTagName是类似的方法。

getElementById是DOM API中的方法，它可以根据元素的id属性获取指定的元素对象。它是一种快速、简单的方法，适合获取单个元素对象。

querySelector是CSS选择器API中的方法，它可以根据CSS选择器获取元素对象，支持复杂的选择器。相比于getElementById，它更加灵活，可以根据元素的class、属性等信息获取元素对象，也可以使用复杂的选择器组合。

一般来说，如果需要获取单个元素对象，且该元素拥有id属性，可以使用getElementById方法，因为它是一种快速、简单的方法。如果需要根据CSS选择器获取元素对象，或者需要支持复杂的选择器，可以使用querySelector方法。

如果需要获取多个元素对象，可以使用querySelectorAll或getElementsByTagName方法，前者支持CSS选择器，后者只能根据标签名获取元素对象。

---
