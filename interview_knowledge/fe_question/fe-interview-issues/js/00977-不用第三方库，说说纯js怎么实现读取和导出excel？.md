---
id: "fe-977"
title: "不用第三方库，说说纯js怎么实现读取和导出excel？"
issue_number: 977
issue_url: "https://github.com/haizlin/fe-interview/issues/977"
labels: ["js"]
created_at: "2019-07-23T20:33:19Z"
direction: "frontend"
category: "js"
---

# 不用第三方库，说说纯js怎么实现读取和导出excel？

## 题目原文（来自 Issue #977）

第99天 不用第三方库，说说纯js怎么实现读取和导出excel？

## 社区答案（4 条评论）

### 答案 1（@xxf1996，0 👍）

目前只知道将后端给的二进制数据包装成`Blob`对象，然后进行导出；
```js
const blob = new Blob([res], { type: 'application/msexcel;charset=UTF-8' })
const url = URL.createObjectURL(blob)
const a = document.createElement('a')
a.href = url
a.click()
```

---

### 答案 2（@liaofangyuan，0 👍）

     let blob = new Blob([res.data],{type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
                let a = document.createElement('a')
                a.download = 'XXX.xlsx'
                a.href =URL.createObjectURL(blob) 
                document.body.appendChild(a)
                a.click()

---

### 答案 3（@EragonBubble，0 👍）

提醒一下 Blob的浏览器支持 IE10+

---

### 答案 4（@xiaoqiangz，0 👍）

> 目前只知道将后端给的二进制数据包装成`Blob`对象，然后进行导出；
> 
> ```js
> const blob = new Blob([res], { type: 'application/msexcel;charset=UTF-8' })
> const url = URL.createObjectURL(blob)
> const a = document.createElement('a')
> a.href = url
> a.click()
> ```

m

---
