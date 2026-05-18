---
id: "fe-1715"
title: "你知道什么是CSS-in-JS吗？说说你对它的了解"
issue_number: 1715
issue_url: "https://github.com/haizlin/fe-interview/issues/1715"
labels: ["css"]
created_at: "2019-12-30T20:38:25Z"
direction: "frontend"
category: "css"
---

# 你知道什么是CSS-in-JS吗？说说你对它的了解

## 题目原文（来自 Issue #1715）

第259天 你知道什么是CSS-in-JS吗？说说你对它的了解
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@cxwht，0 👍）

[CSS in JS简介](https://www.ruanyifeng.com/blog/2017/04/css_in_js.html)
简单说，就是一句话，不要写"行内样式"（inline style）和"行内脚本"（inline script）。

---

### 答案 2（@forever-z-133，0 👍）

有好多种呀，只能列几个我知道的了

```js
const styles = {
  color: red,
};

return <div style={styles} />
```

```js
// index.module.css
.x { color: red }

// index.js
import styles from './index.module.css';
return <div className={styles.x} />
```

```js
const styles = {
  x: { color: red }
};

return <div className={styles.x} />
```

```js
const styles = {
  x: { color: red }
};

return <styles><div className="x" /></style>
```

---

### 答案 3（@Wyt-GitHub8000，0 👍）

CSS-in-JS 是一种将 CSS 样式直接写入 JavaScript 代码中的开发模式，旨在提供更好的 CSS 集成和管理方式。

CSS-in-JS 的主要思想是将 CSS 样式作为 JavaScript 对象来处理，通过动态生成样式类名或者直接生成样式对象的方式，实现样式的动态组合和覆盖。在运行时，这些样式对象会被转换成对应的 CSS 样式，并注入到页面中。

CSS-in-JS 的主要优点有：

避免了样式冲突和命名空间的问题，所有样式都可以动态生成，从而避免了全局样式带来的问题。

支持动态样式和响应式设计，可以根据组件状态和屏幕尺寸生成不同的样式，从而提供更好的用户体验。

支持样式的复用和组合，可以将多个样式对象组合成一个样式对象，或者将一个样式对象复用到多个组件中，从而提高代码的复用率和开发效率。

支持样式的优化和压缩，可以根据不同的编译器和构建工具，将样式对象优化和压缩成更小的代码，从而提高应用的性能和加载速度。

目前，市面上比较流行的 CSS-in-JS 库有 Styled Components、Emotion、JSS 等，它们都提供了各自的 API 和语法，可以根据个人喜好和项目需求进行选择。

---
