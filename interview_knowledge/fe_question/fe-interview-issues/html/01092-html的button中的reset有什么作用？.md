---
id: "fe-1092"
title: "html的button中的reset有什么作用？"
issue_number: 1092
issue_url: "https://github.com/haizlin/fe-interview/issues/1092"
labels: ["html"]
created_at: "2019-08-20T20:35:48Z"
direction: "frontend"
category: "html"
---

# html的button中的reset有什么作用？

## 题目原文（来自 Issue #1092）

第127天 html的button中的reset有什么作用？

## 社区答案（5 条评论）

### 答案 1（@LinStan，0 👍）

`<button type='reset' />`
需要配合form使用
一般用于后台管理系统或者登陆注册页面等包含表单的地方，设为reset的button在点击后会将包含他的表单中的所有用户输入都重置为value指定的默认值。

---

### 答案 2（@xxf1996，0 👍）

`type="reset"`的button，点击后可以重置**当前表单内**所有的`input`为初始值。

---

### 答案 3（@whitesky1225，0 👍）

重置当前所在表单内input的的值为初始值

---

### 答案 4（@EragonBubble，0 👍）

button.type="reset" ，重置按钮，即清除表单数据。与form表单配合使用。demo如下：

> 
    <form action="form_action.asp" method="get">
	  First name: <input type="text" name="fname" />
	  Last name: <input type="text" name="lname" />
	  <button type="submit" value="Submit">Submit</button>
	  <button type="reset" value="Reset">Reset</button>
	</form>

---

### 答案 5（@EmiyaYang，0 👍）

顺便梳理了一下html设置各类表单元素默认值的方法
```
<form>
  <div>
    Select: 
    <select name="cars">
      <option value="volvo">Volvo</option>
      <option value="saab"  selected = "selected" >Saab</option>
      <option value="fiat">Fiat</option>
      <option value="audi">Audi</option>
    </select>
  </div>
  <div>
    Input: 
    <input type="text" name="name" value="123" />
  </div>
  <div>
    CheckBox: 
    <input name="role" type="radio" checked="checked" value="0"/>
    <input name="role" type="radio" value="1"/>
  </div>
  <button type="reset">reset</button>
</form>
```

---
