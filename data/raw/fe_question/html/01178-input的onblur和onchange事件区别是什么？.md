---
id: "fe-1178"
title: "input的onblur和onchange事件区别是什么？"
issue_number: 1178
issue_url: "https://github.com/haizlin/fe-interview/issues/1178"
labels: ["html"]
created_at: "2019-09-10T20:51:47Z"
direction: "frontend"
category: "html"
---

# input的onblur和onchange事件区别是什么？

## 题目原文（来自 Issue #1178）

第148天 input的onblur和onchange事件区别是什么？

## 社区答案（11 条评论）

### 答案 1（@zhangdxiuxiu，6 👍）

onchange是指值改变并且失去焦点时触发的事件
onblur失去焦点时就触发，不管值有没有改变

---

### 答案 2（@Konata9，3 👍）

- `onblur` 在 `input` 失去焦点时候触发。与之对应的是 `onfocus` 事件。无论 `input` 是否有值、值是否有变化，都会触发。
- `onchange` 在 `input` 发生变化然后在失去焦点的时候触发。且先于 `onblur` 触发。`onchange` 只有在 `input` 的值必须与前一次输入不同才会触发。

一个简单的小例子: https://codepen.io/Konata9/pen/oNvdWeG?editors=1111

---

### 答案 3（@fjh352，2 👍）

onchange需要失去焦点吗?我怎么记得是value改变就会出发

---

### 答案 4（@cxwht，0 👍）

onchange是内容改变事件，onblur是失去焦点事件

---

### 答案 5（@LinStan，0 👍）

onchange 是当input内容发生改变且失去焦点
onblur 是失去焦点就会触发
```
<body>
    <input type="text" id="a" placeholder="onchange" onchange="onfun()">
    <input type="text" id="b" placeholder="onblur" onblur="onblu()">
  <script>
    function onfun() {console.log('onchange')}
    function onblu() { console.log('onblur') }
  </script>
</body>
```

---

### 答案 6（@spadek-w，0 👍）

ios onblur 有时候并不你那个预期触发

---

### 答案 7（@xxf1996，0 👍）

> onchange需要失去焦点吗?我怎么记得是value改变就会出发

value改变马上就触发的是`input`事件，`change`事件确实要等`blur`之后才会触发。

---

### 答案 8（@lynette1256，0 👍）

- `onchange` 事件：当元素值发生改变，并且焦点失去时，才会被触发。
- ```onblur`事件：当失去焦点时，即被触发。与事件onfocus`相对应，当对象获得焦点时，onfocus`事件被触发。





---

### 答案 9（@Gloomysunday28，0 👍）

> onchange需要失去焦点吗?我怎么记得是value改变就会出发

那个是react

---

### 答案 10（@vinceok，0 👍）

- oninput：表单内容变化即触发
- onchange：表单内容变化且失去焦点即触发
- onfocus：表单获得焦点触发，readonly适用
- onblur：失去焦点即触发，readonly适用

```html
<body>
    <div class="container">
        <input type="text" oninput="handleOninput()" onchange="handleOnchange()"  onfocus="handleOnfocus()" onblur="handleOnblur()" />
    </div>
    <script>
        function handleOninput() {
            console.log('oninput：' + +new Date())
        }
        function handleOnchange() {
            console.log('onchange：' + +new Date())
        }
       function handleOnfocus() {
           console.log('onfocus：' + +new Date())
        }
        function handleOnblur() {
            console.log('onblur：' + +new Date())
        }
    </script>
</body>
```



---
