---
id: "fe-1994"
title: "怎样使用iframe刷新父级页面？"
issue_number: 1994
issue_url: "https://github.com/haizlin/fe-interview/issues/1994"
labels: ["html"]
created_at: "2020-03-02T20:39:15Z"
direction: "frontend"
category: "html"
---

# 怎样使用iframe刷新父级页面？

## 题目原文（来自 Issue #1994）

第322天 怎样使用iframe刷新父级页面？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@Sylern，0 👍）

parent.location.reload();

---

### 答案 2（@longhui520，0 👍）

 ```js
    //在父页面中
   window.addEventListener("message",function(e){
       if(e.data.reload){
            winodw.location.reload()
       }
    
   }, false);
   //在子页面中
   window.parent.postMessage({reload:true})
  ```

---
