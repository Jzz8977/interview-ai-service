---
id: "fe-1704"
title: "说说js跳出循环return、break、continue的区别？"
issue_number: 1704
issue_url: "https://github.com/haizlin/fe-interview/issues/1704"
labels: ["js"]
created_at: "2019-12-27T20:39:35Z"
direction: "frontend"
category: "js"
---

# 说说js跳出循环return、break、continue的区别？

## 题目原文（来自 Issue #1704）

第256天 说说js跳出循环return、break、continue的区别？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@cxwht，0 👍）

return 是跳出循环，并且返回一个值
break是直接跳出循环并且最后一个循环值不执行；
continue是跳出循环并进入下一个循环，
示例：
```javascript
for(var i=1;i<=10;i++) { 
    if(i==8) { 
        continue; 
    } 
    document.write(i); 
} 
//结果是 1 2 3 4 5 6 7 9 10
```

---

### 答案 2（@zhaodaxian，0 👍）

return 是结束循环，并且返回一个值
break 是跳出当前的循环体，
coninue 是跳出当前这一次的循环，并接着循环

---

### 答案 3（@bozaigao，0 👍）

return：在浏览器环境中必须写在函数体内部，其他地方使用会报Illegal return statement错误，但是在nodejs函数体外使用return则不会报错；
break:主要用用于循环体内结束循环；
continue:用于循环体内结束当前循环，进入下一次循环；

---

### 答案 4（@xiaoqiangz，0 👍）

return 是是结束循环
break: 跳出当前的循环体
continue：跳出当前的当次循环，进入当前循环体的下一次循环

---
