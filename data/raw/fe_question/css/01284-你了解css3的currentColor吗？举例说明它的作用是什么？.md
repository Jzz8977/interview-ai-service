---
id: "fe-1284"
title: "你了解css3的currentColor吗？举例说明它的作用是什么？"
issue_number: 1284
issue_url: "https://github.com/haizlin/fe-interview/issues/1284"
labels: ["css"]
created_at: "2019-10-01T20:35:07Z"
direction: "frontend"
category: "css"
---

# 你了解css3的currentColor吗？举例说明它的作用是什么？

## 题目原文（来自 Issue #1284）

第169天 你了解css3的currentColor吗？举例说明它的作用是什么？

## 社区答案（2 条评论）

### 答案 1（@wwqin，0 👍）

currentColor是 color 属性的值，具体意思是指：currentColor关键字的使用值是 color 属性值的计算值。如果currentColor关键字被应用在 color 属性自身，则相当于是 color: inherit。
它的作用在我看来是指定默认color的值，比如
```
.active{
  color:#C60;
  border:thin  solid;
}
.active{
  color:#C60;
  border:thin  solid currentColor;
}
```
上述代码中的`currentColor`代替了`#C60`

---

### 答案 2（@vkboo，0 👍）

* 概念：当前文字颜色
* 应用场景：`background-color` | `gradient` | `box-shadow` 
* 实际应用场景参考张鑫旭老师的博客：https://www.zhangxinxu.com/wordpress/2014/10/currentcolor-css3-powerful-css-keyword/

---
