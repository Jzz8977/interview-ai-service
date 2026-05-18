---
id: "fe-1830"
title: "写一个汉字与Unicode码的互转的方法"
issue_number: 1830
issue_url: "https://github.com/haizlin/fe-interview/issues/1830"
labels: ["js"]
created_at: "2020-01-27T20:40:04Z"
direction: "frontend"
category: "js"
---

# 写一个汉字与Unicode码的互转的方法

## 题目原文（来自 Issue #1830）

第287天 写一个汉字与Unicode码的互转的方法

[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@Zhou-Bill，0 👍）

```
function encode(string) {
    let result = []
    for(let i = 0; i < string.length; i++) {
        result[i] = ("00" + string.charCodeAt(i).toString(16)).slice(-4);
    }
    return "\\u" + result.join("\\u")
}

function decode(string) {
    return unescape(string)
}
```

---

### 答案 2（@xiaoqiangz，0 👍）

function tounicode(data)
{
  if(data == '') return '请输入汉字';
  var str ='';
  for(var i=0;i<data.length;i++)
  {
   str+="\\u"+parseInt(data[i].charCodeAt(0),10).toString(16);
  }
  return str;
}
function tohanzi(data)
{
  if(data == '') return '请输入十六进制unicode';
  data = data.split("\u");
  var str ='';
  for(var i=0;i<data.length;i++)
  {
    str+=String.fromCharCode(parseInt(data[i],16).toString(10));
  }
  return str;
}

---
