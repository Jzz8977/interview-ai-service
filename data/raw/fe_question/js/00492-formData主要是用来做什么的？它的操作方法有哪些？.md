---
id: "fe-492"
title: "formData主要是用来做什么的？它的操作方法有哪些？"
issue_number: 492
issue_url: "https://github.com/haizlin/fe-interview/issues/492"
labels: ["js"]
created_at: "2019-06-22T21:16:07Z"
direction: "frontend"
category: "js"
---

# formData主要是用来做什么的？它的操作方法有哪些？

## 题目原文（来自 Issue #492）

第68天 formData主要是用来做什么的？它的操作方法有哪些？

## 社区答案（7 条评论）

### 答案 1（@Vi-jay，6 👍）

用于后端参数处理为`multipart/form-data`的情况下 ，现在通常用于上传文件

---

### 答案 2（@smile-2008，1 👍）

> 1、将form表单元素的name与value进行组合
> 2、异步上传表单



---

### 答案 3（@monxiaolee，0 👍）

1、将form表单元素的name与value进行组合
2、异步上传表单

---

### 答案 4（@censek，0 👍）

利用 FormData 对象，可以通过 JavaScript 键值对来模拟一系列表单控件，还可以使用 XMLHttpRequest的 `send()` 方法来异步提交表单。

---

### 答案 5（@Alex-Li2018，0 👍）

可以利用formData来上传表单,或者提交上传的文件
```js
document.getElementById('fileBtn').onchange = function () {

        //这是传入的内容是空
        var fm = new FormData();
        //给fm对象添加文件内容
        fm.append('icon',this.files[0]);

        //发送ajax请求
        var xhr = new XMLHttpRequest();
        //设置请求行
        xhr.open('post','getUrl.php');
        //发送数据
        xhr.send(fm);
        //监听事件完成
        xhr.onreadystatechange = function(){
            if(xhr.readyState == 4 && xhr.status == 200) {
                
                // console.log(xhr.responseText);
  document.querySelector('.imgShow').style.background = "url("+ xhr.responseText +") no-repeat center/cover";
            }
        }
    }
```

---

### 答案 6（@lvpengpeng，0 👍）

利用 FormData 对象，可以通过 JavaScript 键值对来模拟一系列表单控件，还可以使用 XMLHttpRequest的 send() 方法来异步提交表单。

---

### 答案 7（@xiaoqiangz，0 👍）

> 可以利用formData来上传表单,或者提交上传的文件
> 
> ```js
> document.getElementById('fileBtn').onchange = function () {
> 
>         //这是传入的内容是空
>         var fm = new FormData();
>         //给fm对象添加文件内容
>         fm.append('icon',this.files[0]);
> 
>         //发送ajax请求
>         var xhr = new XMLHttpRequest();
>         //设置请求行
>         xhr.open('post','getUrl.php');
>         //发送数据
>         xhr.send(fm);
>         //监听事件完成
>         xhr.onreadystatechange = function(){
>             if(xhr.readyState == 4 && xhr.status == 200) {
>                 
>                 // console.log(xhr.responseText);
>   document.querySelector('.imgShow').style.background = "url("+ xhr.responseText +") no-repeat center/cover";
>             }
>         }
>     }
> ```

基本上是用于form表单合上传文件。

---
