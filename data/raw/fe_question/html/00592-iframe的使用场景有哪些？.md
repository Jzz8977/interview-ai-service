---
id: "fe-592"
title: "iframe的使用场景有哪些？"
issue_number: 592
issue_url: "https://github.com/haizlin/fe-interview/issues/592"
labels: ["html"]
created_at: "2019-07-09T20:52:15Z"
direction: "frontend"
category: "html"
---

# iframe的使用场景有哪些？

## 题目原文（来自 Issue #592）

第85天 iframe的使用场景有哪些？

## 社区答案（8 条评论）

### 答案 1（@fuhao97，4 👍）

1：典型系统结构，左侧是功能树，右侧就是一些常见的table或者表单之类的。为了每一个功能，单独分离出来，采用iframe。 
2：ajax上传文件。 
3：加载别的网站内容，例如google广告，网站流量分析。
4： 在上传图片时，不用flash实现无刷新。
5： 跨域访问的时候可以用到iframe，使用iframe请求不同域名下的资源。

---

### 答案 2（@zlx362211854，2 👍）

下载文件，使用window.open打开选项卡的话，页面会有闪动，用iframe来下载文件，可避免上面的问题

---

### 答案 3（@nowherebutup，1 👍）

1.公共的头部或底部,用iframe嵌入
2.网站的小广告使用iframe嵌入
3.一个系统想用另外一个系统的某个独立功能

---

### 答案 4（@JiangXue93，1 👍）

跨域方面扩展下：
1、接入h5游戏
2、接入支付
3、视频，官网背景视频
4、用户三方登录

---

### 答案 5（@forever-z-133，1 👍）

隔离 dom，比如单独打印某个小页面，又不想受父窗口的样式影响，则可以新建个 iframe 来打印。

---

### 答案 6（@smile-2008，1 👍）

> 1：典型系统结构，左侧是功能树，右侧就是一些常见的table或者表单之类的。为了每一个功能，单独分离出来，采用iframe。 
> 2：ajax上传文件。 
> 3：加载别的网站内容，例如google广告，网站流量分析。
> 4： 在上传图片时，不用flash实现无刷新。
> 5： 跨域访问的时候可以用到iframe，使用iframe请求不同域名下的资源。



---

### 答案 7（@pokerLife，0 👍）

不喜欢iframe，iframe布局都是给懒人准备的，而且使用iframe不利于seo

---

### 答案 8（@dondonZh，0 👍）

1.图表嵌入
2.广告
3.跨域访问


---
