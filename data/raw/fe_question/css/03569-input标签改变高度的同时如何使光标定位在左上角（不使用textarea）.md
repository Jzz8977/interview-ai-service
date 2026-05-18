---
id: "fe-3569"
title: "input标签改变高度的同时如何使光标定位在左上角（不使用textarea）"
issue_number: 3569
issue_url: "https://github.com/haizlin/fe-interview/issues/3569"
labels: ["css"]
created_at: "2021-02-15T20:38:08Z"
direction: "frontend"
category: "css"
---

# input标签改变高度的同时如何使光标定位在左上角（不使用textarea）

## 题目原文（来自 Issue #3569）

第672天 input标签改变高度的同时如何使光标定位在左上角（不使用textarea）
作者：Kano Zhao
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@fayeah，0 👍）

改变高度使用`height`属性，但是如果只有height属性，光标会居中定位：

![image](https://user-images.githubusercontent.com/29644978/108597489-4b5b7000-73c4-11eb-8b21-afd0c6eeda67.png)

如果想光标定位在左上角，可以使用`padding`属性：` padding: 0 0 10px 0;`；

但是要保证`font-size`与`height`保持一致：

```JavaScript
input {
  height: 30px;
  font-size: 30px; 
  padding: 0 0 20px 0; 
}
```
![image](https://user-images.githubusercontent.com/29644978/108597685-40550f80-73c5-11eb-96b0-49bbf5757166.png)


---

### 答案 2（@mmonke，0 👍）

为什么我觉得第一个更好看

---
