---
id: "fe-280"
title: "说说position的absolute和fixed共同与不同点分别是什么？"
issue_number: 280
issue_url: "https://github.com/haizlin/fe-interview/issues/280"
labels: ["css"]
created_at: "2019-06-17T20:37:00Z"
direction: "frontend"
category: "css"
---

# 说说position的absolute和fixed共同与不同点分别是什么？

## 题目原文（来自 Issue #280）

第63天 说说position的absolute和fixed共同与不同点分别是什么？

## 社区答案（6 条评论）

### 答案 1（@alowkeyguy，6 👍）

*  共同点，脱离文档流，形成独立的渲染区（可以用优化动画性能）
*  不同点，position根据第一个不为static的祖先元素定位，fixed定位当元素祖先的 transform  属性非 none 时，容器定位由相对于视口改为相对于该祖先元素

---

### 答案 2（@AndyZjy，4 👍）

相同点：
  1、都是用来给元素定位的属性，具有定位元素的一切特点（例如脱离文本流、不占据空间等等）；
  2、改变元素的呈现方式为display：block；
不同点：
  1、fixed的父元素永远是浏览器窗口，不会根据页面滚动而改变位置；absolute的父元素是可以设置的，他会永远跟随父元素的位置的改变而改变。

---

### 答案 3（@xn213，0 👍）

同：
 1. 元素的block
 2. 脱离文档流，覆盖在正常元素
不同：
 absolute相对元素可设定，而fixed相对于浏览器窗口固定，页面滚动位置不变

---

### 答案 4（@yxkhaha，0 👍）

* 共同点：都能让元素定位
* 不同点： position: absolute; 是根据定位父级定位，而position: fixed; 是根据浏览器窗口定位。

---

### 答案 5（@kruzabc，0 👍）

还有一点：
1.这俩都能触发BFC，与外界布局互不影响。
2.设置`z-index`属性能够产生层叠上下文。

---

### 答案 6（@smile-2008，0 👍）

> 同：
> 
> 1. 元素的block
> 2. 脱离文档流，覆盖在正常元素
>    不同：
>    absolute相对元素可设定，而fixed相对于浏览器窗口固定，页面滚动位置不变



---
