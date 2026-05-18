---
id: "fe-2062"
title: "html如何创建图片热区（img usemap）？"
issue_number: 2062
issue_url: "https://github.com/haizlin/fe-interview/issues/2062"
labels: ["html"]
created_at: "2020-03-14T20:40:31Z"
direction: "frontend"
category: "html"
---

# html如何创建图片热区（img usemap）？

## 题目原文（来自 Issue #2062）

第334天 html如何创建图片热区（img usemap）？
#58
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

```html
    <img src="china.gif" usemap="#mymap">
    <map name="mymap">
     <area shape="rect" href="a.html" coords="0,0,50,50">
     <area shape="circle" href="b.html" coords="120,80,50">
     <area shape="poly" href="c.html" coords="0,0,50,50,100,100,200,200">
    </map>
   ```
   - [参考文章](https://www.cnblogs.com/mq0036/p/3337327.html)

---
