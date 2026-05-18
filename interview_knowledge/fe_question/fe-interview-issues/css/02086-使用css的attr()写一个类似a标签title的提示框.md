---
id: "fe-2086"
title: "使用css的attr()写一个类似a标签title的提示框"
issue_number: 2086
issue_url: "https://github.com/haizlin/fe-interview/issues/2086"
labels: ["css"]
created_at: "2020-03-17T20:38:23Z"
direction: "frontend"
category: "css"
---

# 使用css的attr()写一个类似a标签title的提示框

## 题目原文（来自 Issue #2086）

第337天 使用css的attr()写一个类似a标签title的提示框
#220
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

 ```css
    .box{
        position:relative;
    }
    .box:hover{
        content: attr(data-title);    
        display: inline-block;
        padding: 10px 14px;
        border: 1px solid #ddd;
        border-radius: 5px;
        position: absolute;
        top: -50px;
        left: -10px;
    }
  ```

---
