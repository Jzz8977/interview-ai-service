---
id: "fe-2671"
title: "HTML5如何监听video的全屏和退出全屏？"
issue_number: 2671
issue_url: "https://github.com/haizlin/fe-interview/issues/2671"
labels: ["html"]
created_at: "2020-07-20T20:36:41Z"
direction: "frontend"
category: "html"
---

# HTML5如何监听video的全屏和退出全屏？

## 题目原文（来自 Issue #2671）

第462天 HTML5如何监听video的全屏和退出全屏？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，1 👍）

监听window.resize事件，判断document.fullscreenEnabled || document.fullScreen

---

### 答案 2（@luna2216，0 👍）

监听[fullscreenchange](https://developer.mozilla.org/en-US/docs/Web/API/Document/fullscreenchange_event)事件
```JavaScript
document.addEventListener('fullscreenchange', (event) => {
  // document.fullscreenElement will point to the element that
  // is in fullscreen mode if there is one. If there isn't one,
  // the value of the property is null.
  if (document.fullscreenElement) {
    console.log(`Element: ${document.fullscreenElement.id} entered full-screen mode.`);
  } else {
    console.log('Leaving full-screen mode.');
  }
});
```

---
