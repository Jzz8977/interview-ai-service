---
id: "fe-70"
title: "谈谈你对input元素中readonly和disabled属性的理解"
issue_number: 70
issue_url: "https://github.com/haizlin/fe-interview/issues/70"
labels: ["html"]
created_at: "2019-05-06T20:34:30Z"
direction: "frontend"
category: "html"
---

# 谈谈你对input元素中readonly和disabled属性的理解

## 题目原文（来自 Issue #70）

第21天 谈谈你对input元素中readonly和disabled属性的理解

## 社区答案（21 条评论）

### 答案 1（@yxkhaha，6 👍）

* 相同点：都会使文本框变成只读，不可编辑。
* 不同点：
1.disabled属性在将input文本框变成只读不可编辑的同时，还会使文本框变灰，但是readonly不会。
2.disabled属性修饰后的文本框内容，在不可编辑的同时，通过js也是获取不到的。但是用readonly修饰后的文本框内容，是可以通过js获取到的，也就只是简单的不可编辑而已！
3.disabled属性对input文本框，单选radio,多选checkbox都适用，但是readonly就不适用，用它修饰后的单选以及多选按钮仍然是可以编辑状态的。


---

### 答案 2（@Konata9，6 👍）

总结了前面老哥们的回答，再加上自己查了一下。

在表现上 `readonly` 和 `disabled` 都不能让用户对 `input` 进行编辑。但从含义上两者还是有较大的差别的。

`readonly` 直译为 “只读”，一般用于只允许用户填写一次的信息，提交过一次之后，就不允许再次修改了。

`disabled` 直译为 “禁用”，即这个 `input` 就是不允许填写和使用的（可能是因为权限或者其他原因）。

因此在外观上，`readonly` 与普通 `input` 无异，只是点击后无法进行编辑；而 `disabled` 的 `input` 呈灰色，也不允许点击。从这两点其实也可以看出，对于 `input` 的事件，`readonly` 会响应，而 `disabled` 是不响应的。并且在传输数据上，`disabled` 的数据是不会被获取和上传，`readonly` 的数据会被获取和上传。

---

### 答案 3（@rennzhang，5 👍）

## readonly

把表单的属性设置为`只读`

只读字段是不能修改的。不过，用户仍然可以使用 tab 键切换到该字段，还可以选中或拷贝其文本。

readonly 属性可以防止用户对值进行修改，直到满足某些条件为止（比如选中了一个复选框）。然后，需要使用 JavaScript 消除 readonly 值，将输入字段切换到可编辑状态。

## disabled

`禁用`某个表单

被禁用的 input 元素既不可用，也不可点击。可以设置 disabled 属性，直到满足某些其他的条件为止（比如选择了一个复选框等等）。然后，就需要通过 JavaScript 来删除 disabled 值，将 input 元素的值切换为可用。

## 不同点

1. 生效范围不同
   - `readonly`只对可输入的表单有效
   - `disabled`对所有表单生效

2. 效果不同
   - `readonly`设置只读，可以获取焦点
   - `disabled`直接阻止表单的一切操作

3. 提交不同
   - `readonly`可以正常提交
   - `disabled`会忽略提交


> 来和我一起刷3+1吧
> gitHub: https://github.com/Renato-Z/exercises/blob/master/history.md

---

### 答案 4（@AricZhu，3 👍）

相同点：
都会变灰，并且不可编辑
不同点：
disabled以后，无法获取值，而readonly以后，还是可以获取值的。

---

### 答案 5（@CoderLeiShuo，2 👍）

- 相同点：都会使文本框变成只读，不可编辑

- 不同点：

  - `disabled`属性在将`input`文本框变成只读不可编辑的同时，还会使文本框变灰，但是`readonly`不会。例如：左侧的`input`文本框设置了`readonly`属性，右侧的`input`文本框设置了`disabled`属性

  ![image-20200728153936155](https://picgo-ali.oss-cn-beijing.aliyuncs.com/img/20200728153936.png)

  - 设置了`readonly`属性的`input`元素依然可以获取焦点，但是设置了`disabled`属性的`input`元素没有办法获取焦点。

  ![image-20200728154353112](https://picgo-ali.oss-cn-beijing.aliyuncs.com/img/20200728154353.png)

  - `readonly`只针对`input`和`textarea`有效，而`disabled`对于所有的表单元素都有效。

  ![image-20200728155622153](https://picgo-ali.oss-cn-beijing.aliyuncs.com/img/20200728155622.png)

- 常用情况：

  - 在某个表单中为用户预先填写了某个内容，不允许用户改动，但是在提交时需要传递该值，此时应该将它的属性设置为`readonly`
  - 常常在用户按了提交按钮后，利用`JavaScript`将提交按钮禁用掉，可以防止用户反复点击按钮，多次提交。

- 总结：

  - `readonly`：不可编辑、可复制、可选择、可以接收焦点但不能被修改，后台会接收到传值
  - `disabled`：不可编辑、不可复制、不可选择、不能接收焦点，后台也不会接收到传值

---

### 答案 6（@toddmark，0 👍）

https://stackoverflow.com/questions/7730695/whats-the-difference-between-disabled-disabled-and-readonly-readonly-for-ht

---

### 答案 7（@github-linong，0 👍）

![image](https://user-images.githubusercontent.com/30680461/58152283-baaba980-7c9e-11e9-8988-d3588d423e91.png)

获取不到是指？ @yxkhaha 

---

### 答案 8（@tzjoke，0 👍）

disabled 不能focus，submit的时候也不会把这个值包括进来
Angular 中使用响应式表单的时候如果有控件disabled了，form.getValue()并不会包括disabled控件的值，得使用form.getRawValue()

---

### 答案 9（@seho-dev，0 👍）

看了楼上几位答案，disabled明可以获取呀，你们是不能获取指的是什么？这样些不对吗？
console.log(document.getElementById("in").value);

可以获取的

<body>
	<div id="app"></div>
	<input type="text" id="in" disabled value="3434">
	<script src="src/index.js">
	</script>
</body>

---

### 答案 10（@funlee，0 👍）

> 看了楼上几位答案，disabled明可以获取呀，你们是不能获取指的是什么？这样些不对吗？
> console.log(document.getElementById("in").value);
> 
> 可以获取的
> 
> <script src="src/index.js"> </script>

我试了试，也是可以获取的，不晓得为什么说不能获取

---
