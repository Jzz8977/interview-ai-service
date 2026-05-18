---
id: "fe-1038"
title: "为什么要使用css sprites？"
issue_number: 1038
issue_url: "https://github.com/haizlin/fe-interview/issues/1038"
labels: ["css"]
created_at: "2019-08-07T20:37:37Z"
direction: "frontend"
category: "css"
---

# 为什么要使用css sprites？

## 题目原文（来自 Issue #1038）

第114天 为什么要使用css sprites？
#55 

## 社区答案（6 条评论）

### 答案 1（@LinStan，3 👍）

css sprites指的是将该页面请求的图片资源都拼接到一个图片文件上，通过css从拼接好的图片上获取需要的部分。
优点:
一个是减少了HTTP请求的发送次数
一个是合并后的图片一般小于合并前的图片大小总和
缺点：
如果发生改动需要重新做拼接

---

### 答案 2（@nowherebutup，1 👍）

- 减少HTTP请求
- 增加图片显示速度

---

### 答案 3（@HCLQ，1 👍）

就像钱不够，省着用，一块搬开两块用

---

### 答案 4（@xiangshuo1992，1 👍）

根据项目具体需求来做选择吧，现在小图片用base64 也是可以的，或者图标字体库

---

### 答案 5（@qp97vi，0 👍）

减少页面向服务器请求次数，优化该页面的加载速度

---

### 答案 6（@Konata9，0 👍）

CSS sprites 把许多小图片 icon 合成一张大图片。利用 `background-position` 来显示对应的图片。这样做的好处就是可以减少 http 请求，提高网页的加载速度。如果有 10 个小图标那就需要请求 10 次，如果合成 CSS sprites 就只需要请求一次。

以前一般使用 Photoshop 进行拼接，现在的话有工具可以直接生成。

---
