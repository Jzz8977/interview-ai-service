---
id: "fe-1682"
title: "你有使用过postcss吗？它和less/scss/stylus有什么区别？"
issue_number: 1682
issue_url: "https://github.com/haizlin/fe-interview/issues/1682"
labels: ["css"]
created_at: "2019-12-22T20:38:08Z"
direction: "frontend"
category: "css"
---

# 你有使用过postcss吗？它和less/scss/stylus有什么区别？

## 题目原文（来自 Issue #1682）

第251天 你有使用过postcss吗？它和less/scss/stylus有什么区别？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@d4c-27，0 👍）

Postcss 是一个使用js插件来转换样式的工具，Postcss 的插件会检查你的css

---

### 答案 2（@Wyt-GitHub8000，0 👍）

PostCSS 是一个基于 JavaScript 的 CSS 预处理器，它可以自动处理 CSS 样式，从而提高开发效率和代码质量。与 Less、SCSS 和 Stylus 不同，PostCSS 不是一种新的 CSS 语言，而是一个工具，可以使用插件来处理 CSS。

与 Less、SCSS 和 Stylus 不同，PostCSS 不提供任何新的语法或特性。相反，PostCSS 使用插件来处理 CSS，这些插件可以实现类似于变量、混合、嵌套等功能。通过使用插件，开发人员可以灵活地选择所需的功能，避免了在样式表中引入不必要的功能，从而减少了文件大小和代码复杂性。

另一个区别是，Less、SCSS 和 Stylus 都提供了自己的编译器，可以将其语法转换为标准的 CSS 语法。而 PostCSS 可以与任何现有的 CSS 工具链集成，包括 webpack、Gulp 和 Grunt 等。这使得 PostCSS 更加灵活，可以根据实际情况进行定制。

总之，PostCSS 与 Less、SCSS 和 Stylus 的区别在于它是一个基于 JavaScript 的工具，使用插件来处理 CSS，可以与任何现有的 CSS 工具链集成，并提供更高的灵活性和定制性。

---
