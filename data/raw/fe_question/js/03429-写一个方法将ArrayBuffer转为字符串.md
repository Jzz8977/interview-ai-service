---
id: "fe-3429"
title: "写一个方法将ArrayBuffer转为字符串"
issue_number: 3429
issue_url: "https://github.com/haizlin/fe-interview/issues/3429"
labels: ["js"]
created_at: "2021-01-11T20:40:06Z"
direction: "frontend"
category: "js"
---

# 写一个方法将ArrayBuffer转为字符串

## 题目原文（来自 Issue #3429）

第637天 写一个方法将ArrayBuffer转为字符串
#2727
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@yuhaihe，0 👍）

 let resBlob = new Blob([arraybuffer]) //res为arraybuffer型数据
      let reader = new FileReader()
      reader.readAsText(resBlob, "utf-8")
      reader.onload = () => {
        let tmpResObj = JSON.parse(reader.result)
      }

---

### 答案 2（@NoBey，0 👍）

https://developers.google.com/web/updates/2012/06/How-to-convert-ArrayBuffer-to-and-from-String

```js
function ab2str(buf) {
  return String.fromCharCode.apply(null, new Uint16Array(buf));
}
function str2ab(str) {
  var buf = new ArrayBuffer(str.length*2); // 2 bytes for each char
  var bufView = new Uint16Array(buf);
  for (var i=0, strLen=str.length; i < strLen; i++) {
    bufView[i] = str.charCodeAt(i);
  }
  return buf;
}
```

---
