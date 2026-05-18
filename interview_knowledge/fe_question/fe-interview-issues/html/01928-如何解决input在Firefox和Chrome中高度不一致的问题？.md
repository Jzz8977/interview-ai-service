---
id: "fe-1928"
title: "如何解决input在Firefox和Chrome中高度不一致的问题？"
issue_number: 1928
issue_url: "https://github.com/haizlin/fe-interview/issues/1928"
labels: ["html"]
created_at: "2020-02-18T20:36:41Z"
direction: "frontend"
category: "html"
---

# 如何解决input在Firefox和Chrome中高度不一致的问题？

## 题目原文（来自 Issue #1928）

第309天 如何解决input在Firefox和Chrome中高度不一致的问题？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

- 原因是firefox的input的border-width padding 受win10系统的文本大小设置影响
- 设置一样的样式
    ```css
    input{
        box-sizing:border-box;
        height:20px;
    }
    ```
- 将win10 系统的文本大小设置为100%

---
