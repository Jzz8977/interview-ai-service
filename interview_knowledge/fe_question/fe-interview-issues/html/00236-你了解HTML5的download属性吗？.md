---
id: "fe-236"
title: "你了解HTML5的download属性吗？"
issue_number: 236
issue_url: "https://github.com/haizlin/fe-interview/issues/236"
labels: ["html"]
created_at: "2019-06-11T20:33:49Z"
direction: "frontend"
category: "html"
---

# 你了解HTML5的download属性吗？

## 题目原文（来自 Issue #236）

第57天 你了解HTML5的download属性吗？

## 社区答案（10 条评论）

### 答案 1（@YiXing170，3 👍）

> @YiXing170 那怎么上线呢？难道是我看错了兼容性

我司只兼容chrome，哈哈

---

### 答案 2（@smile-2008，2 👍）

> `<a> download` 属性，**规定被下载的超链接目标**。
> 
> `download` 属性也可以设置一个值来**规定下载文件的名称**。所允许的值没有限制，浏览器将自动检测正确的文件扩展名并添加到文件 (.img, .pdf, .txt, .html, 等等)。



---

### 答案 3（@vinceok，1 👍）

download 属性规定被下载的超链接目标，该属性也可以设置一个值来规定下载文件的名称。兼容性各异，Chrome和Firefox仅支持加载同源链接.。
参考CANIUSE：https://www.caniuse.com/#search=a%20download

---

### 答案 4（@xiangshuo1992，0 👍）

`<a href="/wordpress/wp-content/themes/default/images/index_logo.gif" download="_5332_">下载</a>`
没用过，也不了解，但是看了下兼容性还是挺大问题的，实用性不高。

---

### 答案 5（@YiXing170，0 👍）

之前做流下载的时候设置过download属性，将下载文件的名称变为用户名，但真不知道兼容性😀

---

### 答案 6（@xiangshuo1992，0 👍）

@YiXing170 那怎么上线呢？难道是我看错了兼容性

---

### 答案 7（@NieHang，0 👍）

我倒是用过，用它来下载base64格式的图片，兼容性倒是不咋地

---

### 答案 8（@Vi-jay，0 👍）

自定义下载文件的名称

---

### 答案 9（@jiamianmao，0 👍）

今年了解到的特性，在项目中使用过几次了，很好用，实乃居家旅行必备，只是资源需要在同源地址下。
兼容性的话，我们这儿不太考虑IE。

---

### 答案 10（@censek，0 👍）

 `<a> download` 属性，**规定被下载的超链接目标**。

`download` 属性也可以设置一个值来**规定下载文件的名称**。所允许的值没有限制，浏览器将自动检测正确的文件扩展名并添加到文件 (.img, .pdf, .txt, .html, 等等)。

---
