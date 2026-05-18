---
id: "fe-1371"
title: "举例说明HTML5的标签meter的用法"
issue_number: 1371
issue_url: "https://github.com/haizlin/fe-interview/issues/1371"
labels: ["html"]
created_at: "2019-10-14T20:36:37Z"
direction: "frontend"
category: "html"
---

# 举例说明HTML5的标签meter的用法

## 题目原文（来自 Issue #1371）

第182天 举例说明HTML5的标签meter的用法

## 社区答案（4 条评论）

### 答案 1（@liugezhou，6 👍）

>作用：定义已知范围或分数值内的标量测量。

>说明：<meter> 标签不应用于指示进度（在进度条中）。如果标记进度条，请使用 <progress> 标签。

>注释：<meter> 标签是 HTML 5 中的新标签。
```
<p>显示度量值：</p>
<meter value="3" min="0" max="10">3/10</meter><br>
<meter value="0.6">60%</meter>
<p><b>注释：</b>Internet Explorer 不支持 meter 标签。</p>
```

---

### 答案 2（@winkyHao，6 👍）

1. meta 的charset 属性用来表明文档的编码方式
2. meta的 name 属性用来做SEO的优化
3. meta的content 属性能影响移动适页面布局
4.meta 的http-equiv属性可以自定义http头部内容.等..

---

### 答案 3（@mjhcc365，0 👍）

`使用meter元素展示给定的数据范围
meter value="2" min="0" max="10">2 out of 10</meter>
<meter value="0.6">60%</meter>`

---

### 答案 4（@Rexexe，0 👍）

> 1. meta 的charset 属性用来表明文档的编码方式
> 2. meta的 name 属性用来做SEO的优化
> 3. meta的content 属性能影响移动适页面布局
>    4.meta 的http-equiv属性可以自定义http头部内容.等..

要看好题目哦

---
