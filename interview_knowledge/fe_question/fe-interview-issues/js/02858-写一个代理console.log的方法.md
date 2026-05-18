---
id: "fe-2858"
title: "写一个代理console.log的方法"
issue_number: 2858
issue_url: "https://github.com/haizlin/fe-interview/issues/2858"
labels: ["js"]
created_at: "2020-09-02T20:39:34Z"
direction: "frontend"
category: "js"
---

# 写一个代理console.log的方法

## 题目原文（来自 Issue #2858）

第506天 写一个代理console.log的方法
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@KysonLai，0 👍）

function log(){
  console.log.apply(console,arguments);
}

---
