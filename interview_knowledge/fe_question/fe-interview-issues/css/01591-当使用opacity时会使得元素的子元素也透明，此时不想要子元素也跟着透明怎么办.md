---
id: "fe-1591"
title: "当使用opacity时会使得元素的子元素也透明，此时不想要子元素也跟着透明怎么办？"
issue_number: 1591
issue_url: "https://github.com/haizlin/fe-interview/issues/1591"
labels: ["css"]
created_at: "2019-12-01T20:38:49Z"
direction: "frontend"
category: "css"
---

# 当使用opacity时会使得元素的子元素也透明，此时不想要子元素也跟着透明怎么办？

## 题目原文（来自 Issue #1591）

第230天 当使用opacity时会使得元素的子元素也透明，此时不想要子元素也跟着透明怎么办？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（7 条评论）

### 答案 1（@zhangyalins，2 👍）

使用背景颜色 background-color:rgba(r,g,b,a);
在IE8下有兼容问题，添加filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=#7f000000,endColorstr=#7f000000);  



---

### 答案 2（@windy-boy，1 👍）

当父元素使用opacity时，子元素也会继承该透明度，即使重新设置透明度也不行。楼上的两种方法要么是放弃使用opacity，要么是放弃使用父子关系。但这都不符合和题意。按照题意，既要使用opacity又要父子关系，暂时无解。

---

### 答案 3（@forever-z-133，0 👍）

拆出去，比如伪元素，不搞父子关系。

---

### 答案 4（@Pickup66，0 👍）

找到正确 &nbsp;请告知




------------------&nbsp;原始邮件&nbsp;------------------
发件人:&nbsp;"windy-boy"<notifications@github.com&gt;;
发送时间:&nbsp;2019年12月3日(星期二) 下午5:27
收件人:&nbsp;"haizlin/fe-interview"<fe-interview@noreply.github.com&gt;;
抄送:&nbsp;"404-notfound"<1763392385@qq.com&gt;;"Comment"<comment@noreply.github.com&gt;;
主题:&nbsp;Re: [haizlin/fe-interview] [css] 第230天 当使用opacity时会使得元素的子元素也透明，此时不想要子元素也跟着透明怎么办？ (#1591)




当父元素使用opacity时，子元素也会继承该透明度，即使重新设置透明度也不行。楼上的两种方法要么是放弃使用opacity，要么是放弃使用父子关系，网上也是这两种做法。但这都不符合和题意。按照题意，既要使用opacity又要父子关系，暂时无解。
 
—
You are receiving this because you commented.
Reply to this email directly, view it on GitHub, or unsubscribe.

---

### 答案 5（@azzyx，0 👍）

使用rgba

---

### 答案 6（@d4c-27，0 👍）

子元素的opacity：initial?

---

### 答案 7（@azzyx，0 👍）

这是来自QQ邮箱的假期自动回复邮件。
辛苦了，邮件已经收到~~

---
