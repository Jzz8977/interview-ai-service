---
id: "fe-2918"
title: "举例说明只用html和css如何使得一个列表编号倒序？"
issue_number: 2918
issue_url: "https://github.com/haizlin/fe-interview/issues/2918"
labels: ["html"]
created_at: "2020-09-17T00:44:38Z"
direction: "frontend"
category: "html"
---

# 举例说明只用html和css如何使得一个列表编号倒序？

## 题目原文（来自 Issue #2918）

第520天 举例说明只用html和css如何使得一个列表编号倒序？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@liulingli，3 👍）

```
<!DOCTYPE html>
<html>
<body>
<style>
ol{
display: flex;
flex-wrap: wrap-reverse
}
li{
width: 100%
}
</style>
<ol>
  <li>咖啡</li>
  <li>牛奶</li>
  <li>茶</li>
</ol>
 
</body>
</html>
```

---
