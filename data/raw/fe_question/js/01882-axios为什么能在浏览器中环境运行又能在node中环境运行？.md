---
id: "fe-1882"
title: "axios为什么能在浏览器中环境运行又能在node中环境运行？"
issue_number: 1882
issue_url: "https://github.com/haizlin/fe-interview/issues/1882"
labels: ["js"]
created_at: "2020-02-09T20:40:13Z"
direction: "frontend"
category: "js"
---

# axios为什么能在浏览器中环境运行又能在node中环境运行？

## 题目原文（来自 Issue #1882）

第300天 axios为什么能在浏览器中环境运行又能在node中环境运行？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@hyj443，2 👍）

axios的getDefaultAdapter函数可以判断当前环境，浏览器环境会require一个js文件，node环境会require另一个js文件，前者是用promise管控的xhr一套流程，后者是用node的http库发起http请求。

---

### 答案 2（@sayid760，0 👍）

源码中defaults.js文件里有getDefaultAdapter这个方法，用来判断环境。如果是浏览器就实例new XMLHttpRequest()来发送请求响应服务，node环境就引用http和https库处理和响应http服务。

---
