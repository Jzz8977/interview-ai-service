---
id: "fe-2107"
title: "android手机的微信H5弹出的软键盘挡住了文本框，如何解决？"
issue_number: 2107
issue_url: "https://github.com/haizlin/fe-interview/issues/2107"
labels: ["html"]
created_at: "2020-03-21T20:36:28Z"
direction: "frontend"
category: "html"
---

# android手机的微信H5弹出的软键盘挡住了文本框，如何解决？

## 题目原文（来自 Issue #2107）

第341天 android手机的微信H5弹出的软键盘挡住了文本框，如何解决？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

 ```js
    window.addEventListener("resize", function () {
        if (document.activeElement.tagName == "INPUT" || document.activeElement.tagName == "TEXTAREA") {
            window.setTimeout(function () {
                document.activeElement.scrollIntoViewIfNeeded();
            }, 0);
        }
    })
   ```
   - 表单底部流出一定高的空白

---
