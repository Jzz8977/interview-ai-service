---
id: "fe-2854"
title: "写一个js方法，输入指定类型的选择器(id，class，tagName)可以返回匹配的DOM节，要求兼容和性能"
issue_number: 2854
issue_url: "https://github.com/haizlin/fe-interview/issues/2854"
labels: ["js"]
created_at: "2020-09-01T21:06:57Z"
direction: "frontend"
category: "js"
---

# 写一个js方法，输入指定类型的选择器(id，class，tagName)可以返回匹配的DOM节，要求兼容和性能

## 题目原文（来自 Issue #2854）

第505天 写一个js方法，输入指定类型的选择器(id，class，tagName)可以返回匹配的DOM节，要求兼容和性能
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@censek，0 👍）

```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="ie=edge">
  <title>Document</title>
</head>

<body>
  <div id="first">
    <label>请输入选择器的类型（id/class/tagName）：</label><input type="text" id="type">
  </div>
  <div class="second">
    <label>请输入想要查找的具体的id/class/tagName：</label><input type="text" id="input">
  </div>
  <button onclick="dom()">查询</button>
</body>
<script>
  function dom() {
    let output;
    let type = document.getElementById("type").value;
    let input = document.getElementById("input").value;

    if (type === "id") {
      output = document.getElementById(input);
      console.log(output);
    } else if (type === "class") {
      output = document.getElementsByClassName(input);
      console.log(output);
    } else if (type === "tagname") {
      output = document.getElementsByTagName(input);
      console.log(output);
    } else {
      console.log("error：输入的内容有误，请检查！")
    }
  }
</script>

</html>
```

---

### 答案 2（@wind8866，0 👍）

在本页面打开控制台即可运行
```js
const selectElementAll = (selecter) => {
  selecter = selecter.trim()
  if (/^\#[a-zA-Z_\-]+$/.test(selecter)) {
    return document.getElementById(selecter.replace('#', ''))
  } else if (/^\.[a-zA-Z_\-]+$/.test(selecter)) {
    return document.getElementsByClassName(selecter.replace('.', ''))
  } else if (/^[a-zA-Z]+$/.test(selecter)) {
    return document.getElementsByTagName(selecter)
  } else {
    throw new Error(`无法解析 ${selecter}`)
  }
}
selectElementAll('#start-of-content')
selectElementAll('.show-on-focus')
selectElementAll('DiV')
```

---
