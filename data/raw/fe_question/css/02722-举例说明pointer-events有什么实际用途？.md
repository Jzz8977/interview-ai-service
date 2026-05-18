---
id: "fe-2722"
title: "举例说明pointer-events有什么实际用途？"
issue_number: 2722
issue_url: "https://github.com/haizlin/fe-interview/issues/2722"
labels: ["css"]
created_at: "2020-08-01T20:38:26Z"
direction: "frontend"
category: "css"
---

# 举例说明pointer-events有什么实际用途？

## 题目原文（来自 Issue #2722）

第474天 举例说明pointer-events有什么实际用途？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@luoheix，2 👍）

1、全网置灰效果（全国哀悼）
2、全网添加水印效果（防侵权）

添加一个div，通过fixed和z-index使其覆盖到页面之上，添加pointer-events: none;鼠标穿透
```
.common { // 公共样式
 position: fixed;
  left: 0;
  top: 0;
  z-index: 9999; 
  width: 100%;
  height:100%;
  pointer-events: none; // 鼠标穿透，使其鼠标事件失效，直接点击到下面
}
.gray {  // 置灰效果
  -webkit-filter: grayscale(100%);
  -moz-filter: grayscale(100%);
  -ms-filter: grayscale(100%);
  filter: grayscale(100%);
}
.watermark { // 水印效果
  background: url(watermark.png) repeat;
}
```

---

### 答案 2（@rookieery，0 👍）

在CSS里的z-index覆盖层叠，如果需求是点击时只触发被覆盖的元素的onclick事件，此时一个简单的方案就是给覆盖元素设置pointer-events：none。

---
