---
id: "fe-1869"
title: "当使用@font-face的时候，为什么src中要加入local呢？"
issue_number: 1869
issue_url: "https://github.com/haizlin/fe-interview/issues/1869"
labels: ["css"]
created_at: "2020-02-06T20:38:05Z"
direction: "frontend"
category: "css"
---

# 当使用@font-face的时候，为什么src中要加入local呢？

## 题目原文（来自 Issue #1869）

第297天 当使用@font-face的时候，为什么src中要加入local呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

网上的说法片面不一，CSDN和掘金都没见到正确回复，然后我在MDN找到了比较明确的说法。

MDN的   @font-face   这是一个CSS @规则 ，它允许网页开发者为其网页指定在线字体。 通过这种作者自备字体的方式，@font-face 可以消除对用户电脑字体的依赖。

src
远程字体文件位置的URL或者用户计算机上的字体名称， 可以使用local语法通过名称指定用户的本地计算机上的字体( i.e. src: local('Arial'); )。 如果找不到该字体，将会尝试其他来源，直到找到它。

代码：

@font-face {
  font-family: MyHelvetica;
  src: local("Helvetica Neue Bold"),
  local("HelveticaNeue-Bold"),
  url(MgOpenModernaBold.ttf);
  font-weight: bold;
}
用到了用户本地字体"Helvetica Neue Bold"的备份；如果当前用户(浏览器)未安装该字体(两种可能的字体名都已经试过)，就会用下载的字体"MgOpenModernaBold.ttf"来代替。意味着加入local后，代码加载时会优先采用电脑资源，而不是从网络加载，这个可以加快加载速度，提升用户体验感。

 
————————————————
版权声明：本文为CSDN博主「MyKyle18」的原创文章，遵循CC 4.0 BY-SA版权协议，转载请附上原文出处链接及本声明。
原文链接：https://blog.csdn.net/qq_18547381/java/article/details/104212677

---
