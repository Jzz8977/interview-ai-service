---
id: "fe-118"
title: "html和html5有什么区别呢？"
issue_number: 118
issue_url: "https://github.com/haizlin/fe-interview/issues/118"
labels: ["html"]
created_at: "2019-05-18T20:32:44Z"
direction: "frontend"
category: "html"
---

# html和html5有什么区别呢？

## 题目原文（来自 Issue #118）

第33天 html和html5有什么区别呢？

## 社区答案（7 条评论）

### 答案 1（@qq674785876，0 👍）

1.HTML5简化了很多细微的语法，例如doctype的声明，只需要写<!doctype html>就行了。HTML5与HTML5，XHTML1兼容，但是与SGML不兼容。
2.新增与语义化标签【header、footer、section、article等】
3.canvas替代Flash

---

### 答案 2（@seho-dev，0 👍）

html4一下是基于SGML的，H5不是，因为HTML要写很长的DTD规范描述，H5不用写
H5在HTML基础上增加了很多语义化的标签以及canvas和svg，媒体等的支持

---

### 答案 3（@censek，0 👍）

HTML5 新增了许多标签（结构标签，表单标签，媒体标签，其他功能标签）
https://blog.csdn.net/Bule_daze/article/details/78966167

---

### 答案 4（@blueRoach，0 👍）

html一般指的是H5之前的版本

- H5定义html标签是简化了许多
- 增加了许多语义化的标签，从而更利于seo
- 增加了许多新功能，如canvas、video、SVG


---

### 答案 5（@CoderLeiShuo，0 👍）

#### 文档声明区别

HTML文档的类型声明为：

```html
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
//或
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" 
          "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
```

HTML5文档的类型声明为：

```html
<!DOCTYPE html>
```

#### 结构语义区别

`HTML`：没有体现结构语义的标签，如`<div id='nav'></div>`

`HTML5`：添加了许多具有语义化的标签，如：`<article>`、`<aside>`、`<audio>`，更利于SEO

相对于`HTML`，`HTML5`中新增和修改了一些元素

#### 绘图区别

`HTML5`：HTML5的`canvas`素使用脚本（通常使用`JavaScript`）在网页是绘制图像，可以控制画布上每个像素

#### 音频的视频的支持

`HTML`：如果不使用Flash播放器支持，它不支持音频和视频

 `HTML5`：使用`<audio>`和`<vedio>`标签来支持音频和视频控制。

---

### 答案 6（@smile-2008，0 👍）

1.HTML5简化了很多细微的语法，例如doctype的声明，只需要写<!doctype html>就行了。HTML5与HTML5，XHTML1兼容，但是与SGML不兼容。
2.新增与语义化标签【header、footer、section、article等】
3.canvas替代Flash

---

### 答案 7（@Iambecauseyouare，0 👍）

html5在声明方面较于html更简便，html5的语义化更标准

---
