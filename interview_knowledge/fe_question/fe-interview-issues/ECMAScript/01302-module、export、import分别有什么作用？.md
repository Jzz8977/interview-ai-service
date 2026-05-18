---
id: "fe-1302"
title: "module、export、import分别有什么作用？"
issue_number: 1302
issue_url: "https://github.com/haizlin/fe-interview/issues/1302"
labels: ["ECMAScript"]
created_at: "2019-10-05T03:42:27Z"
direction: "frontend"
category: "ECMAScript"
---

# module、export、import分别有什么作用？

## 题目原文（来自 Issue #1302）

module、export、import分别有什么作用？

## 社区答案（4 条评论）

### 答案 1（@WSQ233，0 👍）

import导入模块功能。import导入的只是一个只读引用，等到脚本执行时根据引用才到模块里去取值。这也就是import可以按需加载的原因。
export 指定输出的代码
module 要在js中使用ES6的import。<script type="module "></script >，script 的type定义为module 

---

### 答案 2（@bozaigao，0 👍）

在es6之前,javascript没有模块系统,它无法将一个大程序拆分成若干个互相依赖的小文件,然后在用简单的方法拼装起来.为了做到模块化,在es6之前,有AMD（requireJS）、CMD（玉伯的seajs)等社区方案，es6的module、export、import相当于官方的模块化方案，同时基于这种模块化方法的snowpack、以及vue3的vite这类打包器，编译加载js速度都非常快，带来极致的开发体验。

---

### 答案 3（@hyj443，0 👍）

import一个js文件（模块），它会暴露为一个对象

export就是在这个文件对象中添加有名属性

export default是给文件对象的default属性添加属性值


---

### 答案 4（@Cai-zhiji，0 👍）

在 JavaScript 中，模块化是一种组织和管理代码的方式，而 module、export 和 import 是用于实现模块化的关键词。

# module
module 关键词用于标识一个文件是一个模块。通过将代码组织在模块中，我们可以将其作为独立的单元进行导入和导出。
# export
export 关键词用于将模块中的内容导出，使其可以被其他模块引用和使用。通过 export，我们可以将变量、函数、类或对象等暴露给其他模块。
# import
import 关键词用于从其他模块中导入需要使用的内容。通过 import，我们可以引入其他模块导出的变量、函数、类或对象等，并在当前模块中使用。
# 示例
```
// 模块A
export const name = 'John';
export function greet() {
  console.log(`Hello, ${name}!`);
}

// 模块B
import { name, greet } from './moduleA';

console.log(name); // 输出 'John'
greet(); // 输出 'Hello, John!'
```
这三个关键词一起协作，实现了模块化的功能。我们可以将代码分割成多个模块，每个模块负责不同的功能，并使用 export 将需要暴露的内容导出，然后在其他模块中使用 import 引入需要的内容。

---
