---
id: "fe-562"
title: "你有用过HTML5中的datalist标签吗？说说你对它的理解"
issue_number: 562
issue_url: "https://github.com/haizlin/fe-interview/issues/562"
labels: ["html"]
created_at: "2019-07-02T20:49:37Z"
direction: "frontend"
category: "html"
---

# 你有用过HTML5中的datalist标签吗？说说你对它的理解

## 题目原文（来自 Issue #562）

第78天 你有用过HTML5中的datalist标签吗？说说你对它的理解

## 社区答案（12 条评论）

### 答案 1（@linlinLittleTime，12 👍）

<datalist>标签规定了<input> 标签中可能的选项列表；
<datalist>标签中的id要与<input>标签中的list相对应；
实例：
```
<input list="browsers">
<datalist id="browsers">
  <option value="Internet Explorer">
  <option value="Firefox">
  <option value="Chrome">
  <option value="Opera">
  <option value="Safari">
</datalist>

```

---

### 答案 2（@forever-z-133，2 👍）

感觉大家都没有在项目中用过呢，反正很不好用就对了，
因为往往这块是异步请求重绘 option 的嘛，但何时下拉出现处理得非常不秒，
option 的样式不可改，内部元素也定高等问题，造成其非常鸡肋呀。

---

### 答案 3（@smile-2008，2 👍）

> 没有用过，现查的。
> 标签定义选项列表。请与 input 元素配合使用该元素，来定义 input 可能的值。
> datalist 及其选项不会被显示出来，它仅仅是合法的输入值列表。



---

### 答案 4（@xujunBachlor，1 👍）

datalist是html5新增的元素，与input输入框搭配使用，类似select下拉框，支持模糊搜索选项，支持键盘上下键操作，回车键可以触发onchange 事件，选中option可以触发onchange事件
```
<input list="list" onchange="ahri(event)">
<datalist id="list">
	<option value="ahri">
	<option value="annie">
	<option value="akali">
	<option value="leona">
	<option value="dianna">
</datalist>
<script>
function ahri(e) {
	console.log(e.target.value)
}
</script>
```

---

### 答案 5（@DBTXf，0 👍）

没有用过，现查的。
 <datalist> 标签定义选项列表。请与 input 元素配合使用该元素，来定义 input 可能的值。
datalist 及其选项不会被显示出来，它仅仅是合法的输入值列表。
<input id="myCar" list="cars" />
<datalist id="cars">
  <option value="BMW">
  <option value="Ford">
  <option value="Volvo">
</datalist>

---

### 答案 6（@dropSence，0 👍）

datalist是HTML5新增的标签   用于在用户输入时给出一批建议数据  如果需要用到datalist  请给对应的input的list属性和datalist的ID属性设置上一样的属性值  datalist给出的选项用option包裹  选项值用option的value属性给出。datalist支持全局属性和事件属性。

---

### 答案 7（@coder-OD，0 👍）

<datalist>定义选项的列表，跟input配合使用，展示input可能输入的值，并且根据输入进行过滤，既可以选择定义在datalist中的项，也可以自行输入值，注意需要用input中的list属性来绑定datalist

---

### 答案 8（@tongshoutongjiao，0 👍）

<datalist> 标签定义选项列表。请与 input 元素配合使用该元素，来定义 input 可能的值。
以上是w3c给的定义，之前没用过，看起来还挺方便的。

---

### 答案 9（@NingBaozi，0 👍）

1.定义：H5中新标签，配合<input> “自动完成”的特性，给用户的选项列表
2.使用：<datalist>中排列<option>选项，并与input绑定（<input>中list与<datalist>中id选项值相同）
3.兼容：ie9以上

---

### 答案 10（@Rui012345，0 👍）

datalist是h5定义的新标签，给出用户选项，配合input使用，input中的list属性值与datalist中的id属性值关联。

---
