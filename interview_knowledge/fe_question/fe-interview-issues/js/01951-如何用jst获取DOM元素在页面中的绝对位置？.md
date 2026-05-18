---
id: "fe-1951"
title: "如何用jst获取DOM元素在页面中的绝对位置？"
issue_number: 1951
issue_url: "https://github.com/haizlin/fe-interview/issues/1951"
labels: ["js"]
created_at: "2020-02-22T20:38:38Z"
direction: "frontend"
category: "js"
---

# 如何用jst获取DOM元素在页面中的绝对位置？

## 题目原文（来自 Issue #1951）

第313天 如何用jst获取DOM元素在页面中的绝对位置？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@longhui520，1 👍）

 * 递归获取
   ```javaScript
    function getTop(e){
        var offset=e.offsetTop;
        if(e.offsetParent!=null) offset+=getTop(e.offsetParent);
        return offset;
    }
    ```
* [参考](https://www.jb51.net/article/138770.html)

---

### 答案 2（@xiaoqiangz，0 👍）

Element.getBoundingClientRect().x  Element.getBoundingClientRect().y

---
