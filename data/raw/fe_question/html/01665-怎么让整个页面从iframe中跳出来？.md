---
id: "fe-1665"
title: "怎么让整个页面从iframe中跳出来？"
issue_number: 1665
issue_url: "https://github.com/haizlin/fe-interview/issues/1665"
labels: ["html"]
created_at: "2019-12-18T20:37:01Z"
direction: "frontend"
category: "html"
---

# 怎么让整个页面从iframe中跳出来？

## 题目原文（来自 Issue #1665）

第247天 怎么让整个页面从iframe中跳出来？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@jokertzw，0 👍）

        window.onload = function(){
            document.querySelector('button').addEventListener('click',()=>{
                window.location.href = document.querySelector('iframe').src
            })
            
        }

---
