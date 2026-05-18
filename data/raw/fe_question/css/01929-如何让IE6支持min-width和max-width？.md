---
id: "fe-1929"
title: "如何让IE6支持min-width和max-width？"
issue_number: 1929
issue_url: "https://github.com/haizlin/fe-interview/issues/1929"
labels: ["css"]
created_at: "2020-02-18T20:37:50Z"
direction: "frontend"
category: "css"
---

# 如何让IE6支持min-width和max-width？

## 题目原文（来自 Issue #1929）

第309天 如何让IE6支持min-width和max-width？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

- 利用IE特有的css语法
    ```css
    .className {
        max-width:620px;
        min-width:1px;
        _width:expression(this.scrollWidth > 620 ? "620px":(this.scrollWidth < 1? "1px":"auto"));
    }
    ```
- [参考文章](https://www.jb51.net/css/76142.html)

---
