---
id: "fe-38"
title: "html5中的form怎么关闭自动完成？"
issue_number: 38
issue_url: "https://github.com/haizlin/fe-interview/issues/38"
labels: ["html"]
created_at: "2019-04-28T21:02:39Z"
direction: "frontend"
category: "html"
---

# html5中的form怎么关闭自动完成？

## 题目原文（来自 Issue #38）

第13天 html5中的form怎么关闭自动完成？

## 社区答案（21 条评论）

### 答案 1（@seho-dev，3 👍）

h5新增的补全功能，菜鸟教程上写的比较含糊比较难懂；
解释： 在部分浏览器上，foucs输入框可以把之前输入过的值自动填入，如果不想自动填入，可以关掉它；
autocomplete="off"
默认是"on" 开启状态

一般业务下不会调整这个自动完成，因为对产品来说简化用户操作，建议打开

---

### 答案 2（@Konata9，1 👍）

在 `input` 标签中，可以设置 `autocomplete="off"` 来关闭自动完成。
但这个属性在不同的浏览器上兼容并不好，因此需要配合 `type="newpassword"` 等其他属性来关闭自动完成。  

---

### 答案 3（@hc951221，1 👍）

看到这个问题我懵逼了，不知道啥是自动完成

---

### 答案 4（@LeiDeMing，1 👍）

[TIM截图20190919152612.png](http://ww1.sinaimg.cn/large/0060ZzrAgy1g74uypeffyj31090clmy9.jpg)
我来科普啦！

    <form action="" id="formDom">
            <label for="in1">请输入</label><input id="in1" type="text" >
            <input type="submit" value="提交"  autocomplete='off'>
    </form>

    let formDom=document.querySelector('#formDom')
        formDom.onclick=function(e){
             e.preventDefault(); //阻止默认事件，防止自动提交
     }

---

### 答案 5（@yxkhaha，0 👍）

设置form的autocomplete属性为off

---

### 答案 6（@chenliwen123，0 👍）

autocomplete="off"

---

### 答案 7（@haizhilin2013，0 👍）

@hc951221 正好学习下，查漏补缺

---

### 答案 8（@wython，0 👍）

自动补全，自动完成第一反应不知道问的啥

---

### 答案 9（@zlqGitHub，0 👍）

操作表单form的autocomplete属性值
```html
<form action="demo_form.html" method="get" autocomplete="off">
  First name:<input type="text" name="fname"><br>
  E-mail: <input type="email" name="email"><br>
  <input type="submit">
</form>
```

---

### 答案 10（@lishichengyan，0 👍）

也许把问题改成“自动填充”或者“自动补全”会好一点。

---
