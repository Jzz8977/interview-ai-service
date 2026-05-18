---
id: "fe-1657"
title: "如何能防止网页禁止被iframe嵌入呢？"
issue_number: 1657
issue_url: "https://github.com/haizlin/fe-interview/issues/1657"
labels: ["html"]
created_at: "2019-12-16T20:36:05Z"
direction: "frontend"
category: "html"
---

# 如何能防止网页禁止被iframe嵌入呢？

## 题目原文（来自 Issue #1657）

第245天 如何能防止网页禁止被iframe嵌入呢？ 
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（9 条评论）

### 答案 1（@vinceok，2 👍）

HTTP响应头信息中的X-Frame-Options，可以指示浏览器是否应该加载一个iframe中的页面。如果服务器响应头信息中没有X-Frame-Options，则该网站存在ClickJacking攻击风险。网站可以通过设置X-Frame-Options阻止站点内的页面被其他页面嵌入从而防止点击劫持。

[解决方案](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/X-Frame-Options)

1. deny：表示该页面不允许在 frame 中展示，即便是在相同域名的页面中嵌套也不允许
2. sameorigin：表示该页面可以在相同域名页面的 frame 中展示
3. allow-from *uri*：表示该页面可以在指定来源的 frame 中展示

---

### 答案 2（@SXX19950910，1 👍）

```javascript
if(self != top) { 
    top.location = self.location
 }
```

---

### 答案 3（@zishiluojin，1 👍）

X-Frame-Options: deny

---

### 答案 4（@Jarsey，1 👍）

补充一个：X-Frame-Options: SAMEORIGIN

---

### 答案 5（@fxwing，0 👍）

```
try{
　　top.location.hostname;
　　if (top.location.hostname != window.location.hostname) {
　　　　top.location.href =window.location.href;
　　}
}
catch(e){
　　top.location.href = window.location.href;
}
```

---

### 答案 6（@wangjingithub，0 👍）

这个题目的意思是不是如何让网页嵌入iframe?

---

### 答案 7（@zishiluojin，0 👍）

> 这个题目的意思是不是如何让网页嵌入iframe?

这个题的意思是如何不让你的网页被他人嵌入到iframe

---

### 答案 8（@haizhilin2013，0 👍）

> 这个题目的意思是不是如何让网页嵌入iframe?

不是的，意思是：如何不让网页嵌入iframe。比如有些广告的植入是通过iframe的方式，通过判断使得iframe不能被插入，通过iframe插入的广告也可以起到一定的阻止作用。

---

### 答案 9（@forever-z-133，0 👍）

用 MutationObserver 或 轮询+window.frames 监听是否加入了 iframe 么

---
