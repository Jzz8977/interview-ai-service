---
id: "fe-2729"
title: "一般习惯把js写在`</body>`前，但有例外的情况吗？说说看"
issue_number: 2729
issue_url: "https://github.com/haizlin/fe-interview/issues/2729"
labels: ["html"]
created_at: "2020-08-03T20:36:13Z"
direction: "frontend"
category: "html"
---

# 一般习惯把js写在`</body>`前，但有例外的情况吗？说说看

## 题目原文（来自 Issue #2729）

第476天 一般习惯把js写在`</body>`前，但有例外的情况吗？说说看
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@ruihengChe，0 👍）

有，有写在head里面，还有写在</html>后面
我都是写在</html>后面，把所有代码都写在window.onload函数里面，这样等页面的所有元素加载完毕，js才会执行。

---

### 答案 2（@Joevin-Tang，0 👍）

需要在页面渲染前加载的一般放在head里，类似一些动画库

---

### 答案 3（@Mszmy，0 👍）

js的放置位置有三种：
（1）放在head标签内
（2）放在body标签内
（3）外部script

---
