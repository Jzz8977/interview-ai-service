---
id: "fe-3379"
title: "写一个方法动态同步加载script文件"
issue_number: 3379
issue_url: "https://github.com/haizlin/fe-interview/issues/3379"
labels: ["js"]
created_at: "2020-12-31T20:40:08Z"
direction: "frontend"
category: "js"
---

# 写一个方法动态同步加载script文件

## 题目原文（来自 Issue #3379）

第626天 写一个方法动态同步加载script文件
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@DiscoverForever，0 👍）

```javascript
// 使用await异步变同步
function loadScript(url) {
  return new Promise((resove, reject) => {
    
    const script = document.createElement('script')
    script.src = url
    script.crossorigin = 'anonymous'
    script.onload = resove
    script.onerror = reject
    document.head.appendChild(script)
  })
}
// 动态注入脚本浏览器默认会有安全策略拦截 可以设置meta的Content-Security-Policy设置安全白名单
// https://stackoverflow.com/questions/31211359/refused-to-load-the-script-because-it-violates-the-following-content-security-po
 await loadScript('https://github.githubassets.com/assets/issues-1d34adc98ebf.js')
 ```

---
