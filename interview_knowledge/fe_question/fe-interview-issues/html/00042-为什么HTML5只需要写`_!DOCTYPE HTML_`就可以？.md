---
id: "fe-42"
title: "为什么HTML5只需要写`<!DOCTYPE HTML>`就可以？"
issue_number: 42
issue_url: "https://github.com/haizlin/fe-interview/issues/42"
labels: ["html"]
created_at: "2019-04-29T20:35:37Z"
direction: "frontend"
category: "html"
---

# 为什么HTML5只需要写`<!DOCTYPE HTML>`就可以？

## 题目原文（来自 Issue #42）

第14天 为什么HTML5只需要写`<!DOCTYPE HTML>`就可以？

## 社区答案（14 条评论）

### 答案 1（@Konata9，42 👍）

因为 HTML5 与 HTML4 基于的基准不同。HTML4 基于 SGML 因此需要除了 `DOCTYPE` 外还需要引入 DTD 来告诉浏览器用什么标准进行渲染。DTD 还分为标准模式、严格模式。如果什么都不写，就完全让浏览器自我发挥，会变成怪异模式。

HTML5 不基于 SGML，因此后面就不要跟 DTD，但是需要 `DOCTYPE` 来规范浏览器的渲染行为。

注：SGML 是通用标记语言的集合。其中有 HTML、XML，因此需要用 DTD 来指定使用那种规范。

---

### 答案 2（@0x3c，1 👍）

HTML5 之前基于 SGML, SGML 需要指定 DTD 解析文档, 可通过`<!DOCTYPE>`指定要使用的 DTD, 若不写则会进入怪异模式; HTML5 不基于 SGML, 不需要指明 DTD, 其`<!DOCTYPE>`只有一种: `<!DOCTYPE html>`.

---

### 答案 3（@hbl045，0 👍）

这个HTML5新标，H4之前还是要写很长一串的文本申明，还分有传统模式，严格模式

---

### 答案 4（@tsl1127，0 👍）

DOCTYPE是document type的缩写，是HTML中用来区分标准模式和怪异模式的声明，用来告知浏览器用标准模式渲染页面，在页面开始写<!DOCTYPE html>即可
怪异模式兼容老页面

---

### 答案 5（@giggleCYT，0 👍）

因为HTML5不再基于SGML，不需要对DTD进行引用，但是需要 DOCTYPE 来规范浏览器的行为

---

### 答案 6（@smile-2008，0 👍）

HTML5 之前基于 SGML, SGML 需要指定 DTD 解析文档, 可通过<!DOCTYPE>指定要使用的 DTD, 若不写则会进入怪异模式; HTML5 不基于 SGML, 不需要指明 DTD, 其<!DOCTYPE>只有一种: <!DOCTYPE html>.

---

### 答案 7（@xiezhenghua123，0 👍）

规定标准模式
不写的话就按照混杂模式执行代码（兼容旧版浏览器）

---

### 答案 8（@amikly，0 👍）

## DOCTYPE

- DOCTYPE（Document Type Declaration）用于声明文档类型和DTD（Document Type Definition）规范，

  确保不同浏览器以相同的方式解析文档，以及执行相同的渲染模式。

- DTD就是文档类型定义，一种标记符的语法规则，保证SGML和XML文档格式的合法性。

### 因为HTML5不再基于SGML，所以不需要引用DTD，只需要一个根元素（HTML）即可

---

### 答案 9（@yxllovewq，0 👍）

总结：
DOCTYPE：不是html标签，必须放置于html文件首行，告诉浏览器以何种方式解析html文件。默认以怪异模式渲染。
html5以前，DOCTYPE基于SGML，需要显式申明DTD，html5后，不再基于SGML，不需要显式声明DTD。

---

### 答案 10（@WangXi01，0 👍）

doctype是document type的意思，html5之前，基于sgml，除了doctype外还需要告诉浏览器是标准模式还是怪异模式，但是html5就不需要这个了，所以只需要引入<!DOCTYPE HTML>

---
