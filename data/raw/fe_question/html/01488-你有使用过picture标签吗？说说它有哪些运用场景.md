---
id: "fe-1488"
title: "你有使用过picture标签吗？说说它有哪些运用场景"
issue_number: 1488
issue_url: "https://github.com/haizlin/fe-interview/issues/1488"
labels: ["html"]
created_at: "2019-11-06T20:36:13Z"
direction: "frontend"
category: "html"
---

# 你有使用过picture标签吗？说说它有哪些运用场景

## 题目原文（来自 Issue #1488）

第205天 你有使用过picture标签吗？说说它有哪些运用场景
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@xia-li-lin，0 👍）

运用场景：
1、针对不同的media条件裁剪或修改图像
2、遇到浏览器不支持的特定格式时，提供不同的图像格式。

---

### 答案 2（@jsThin，0 👍）

匹配不同的屏幕尺寸，显示不同的图片


---

### 答案 3（@zhaofeipeter，0 👍）

HTML &lt;picture&gt; 元素通过包含零或多个 &lt;source&gt; 元素和一个 &lt;img&gt; 元素来为不同的显示/设备场景提供图像版本。浏览器会选择最匹配的子 &lt;source&gt; 元素，如果没有匹配的，就选择 &lt;img&gt; 元素的 src 属性中的URL。然后，所选图像呈现在&lt;img&gt;元素占据的空间中。

---
