---
id: "fe-1125"
title: "说说你对css的will-change属性的理解，它有什么作用呢？"
issue_number: 1125
issue_url: "https://github.com/haizlin/fe-interview/issues/1125"
labels: ["css"]
created_at: "2019-08-28T20:31:58Z"
direction: "frontend"
category: "css"
---

# 说说你对css的will-change属性的理解，它有什么作用呢？

## 题目原文（来自 Issue #1125）

第135天 说说你对css的will-change属性的理解，它有什么作用呢？

## 社区答案（4 条评论）

### 答案 1（@HCLQ，4 👍）

告诉浏览器,这个元素的某些属性可能会频繁变动触发回流，要求浏览器给予资源进行优化，一般浏览器会给这个元素单独生成一个图层渲染,gpu加速等提前优化手段
不应过度使用这个属性,这属性只是性能出现问题的最后手段



---

### 答案 2（@ShuiXinSuoYu，0 👍）

适用于dom与js交互页面，提高页面响应速度。

---

### 答案 3（@panjiangyi，0 👍）

创建新的图层。
做动画时，浏览器会重绘整个图层，如果改变的元素与静止的元素再一个图层上，会导致静止的元素也被重绘。
用在需要做动画的元素上。

可以在开发者工具的layer里看到图层信息。

---

### 答案 4（@zhangkuibao，0 👍）

will-change 属性设置后浏览器就开始为变化做准备，大量使用该属性会引起性能问题，对于简单的过渡动画应该在动画开始前添加 will-change 属性，动画结束后删除 will-change。

---
