---
id: "fe-2090"
title: "举例说明如何从html元素继承box-sizing？"
issue_number: 2090
issue_url: "https://github.com/haizlin/fe-interview/issues/2090"
labels: ["css"]
created_at: "2020-03-18T20:37:27Z"
direction: "frontend"
category: "css"
---

# 举例说明如何从html元素继承box-sizing？

## 题目原文（来自 Issue #2090）

第338天 举例说明如何从html元素继承box-sizing？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@wheatup，0 👍）

通常的做法：
```css
*, *::before, *::after {
  box-sizing: inherit;
}

html {
  box-sizing: border-box;
}
```

---

### 答案 2（@longhui520，0 👍）

  ```css
    html{
        box-sizing:border-box;
    }
    *,*:before,*:after{
        box-sizing:inherit;
    }
   ```

---
