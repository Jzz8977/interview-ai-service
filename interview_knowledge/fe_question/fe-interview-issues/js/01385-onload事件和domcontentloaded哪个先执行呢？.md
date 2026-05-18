---
id: "fe-1385"
title: "onload事件和domcontentloaded哪个先执行呢？"
issue_number: 1385
issue_url: "https://github.com/haizlin/fe-interview/issues/1385"
labels: ["js"]
created_at: "2019-10-17T20:39:27Z"
direction: "frontend"
category: "js"
---

# onload事件和domcontentloaded哪个先执行呢？

## 题目原文（来自 Issue #1385）

第185天 onload事件和domcontentloaded哪个先执行呢？

## 社区答案（5 条评论）

### 答案 1（@nowherebutup，4 👍）

DomContentLoaded先执行,它在DOM内容加载完毕,就可以执行,而不必等待img,css加载完成
onload需要所有资源全都加载完成才可以;

---

### 答案 2（@JSluowen，3 👍）

**window.onload**：它表示页面上的元素全部都加载完成，包括（图片，样式表等资源），它是属于原声Js 中的一个方法，	他只能注册一个。

**document.onDOMContentLoaded**：表示DOM节点加载完成就立即执行，无需等待样式表，图像完成加载

---

### 答案 3（@bozaigao，0 👍）

```js
window.onload=function (){
    console.log('onload');
   }

   document.addEventListener('DOMContentLoaded',()=>{
    console.log('domcontentloaded');
   })
```
domcontentloaded先打印


---

### 答案 4（@d4c-27，0 👍）

window.onload ：页面全部资源加载完才会执行，包括图片、视频等
DOMContentLoaded：DOM 渲染完即可执行，此时图片、视频还可能没有加载完

---

### 答案 5（@xiaoqiangz，0 👍）

DomContentLoaded先执行,当初始的 HTML 文档被完全加载和解析完成之后，DOMContentLoaded 事件被触发，而无需等待样式表、图像和子框架的完全加载DOM挂载完执行。
onload需要所有资源全都加载完成才可以，包括css/img/子框架等等

---
