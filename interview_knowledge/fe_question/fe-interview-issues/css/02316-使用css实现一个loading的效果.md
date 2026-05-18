---
id: "fe-2316"
title: "使用css实现一个loading的效果"
issue_number: 2316
issue_url: "https://github.com/haizlin/fe-interview/issues/2316"
labels: ["css"]
created_at: "2020-04-30T20:37:29Z"
direction: "frontend"
category: "css"
---

# 使用css实现一个loading的效果

## 题目原文（来自 Issue #2316）

第381天 使用css实现一个loading的效果
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@censek，0 👍）

```html
<div class="donut"></div>
```
```css
@Keyframes donut-spin {
   0% {
     transform: rotate(0deg);
   }

   100% {
     transform: rotate(360deg);
   }
}

.donut {
   display: inline-block;
   border: 4px solid rgba(0, 0, 0, 0.1);
   border-left-color: #59a782;
   border-radius: 50%;
   width: 30px;
   height: 30px;
   animation: donut-spin 1.2s linear infinite;
}
```

---
