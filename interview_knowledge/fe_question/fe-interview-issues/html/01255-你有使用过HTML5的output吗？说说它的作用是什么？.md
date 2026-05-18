---
id: "fe-1255"
title: "你有使用过HTML5的output吗？说说它的作用是什么？"
issue_number: 1255
issue_url: "https://github.com/haizlin/fe-interview/issues/1255"
labels: ["html"]
created_at: "2019-09-24T20:36:53Z"
direction: "frontend"
category: "html"
---

# 你有使用过HTML5的output吗？说说它的作用是什么？

## 题目原文（来自 Issue #1255）

第162天 你有使用过HTML5的output吗？说说它的作用是什么？

## 社区答案（4 条评论）

### 答案 1（@vkboo，2 👍）

* 定义表单输出
* 它有以下属性
    - for: <element_id> 定义输出域相关的一个或多个元素
    - form: <form_id> 定义输入字段所属的一个或多个表单
    - name: <name> 定义对象的唯一名称。（表单提交时使用）
* Demo
```HTML
<form id="form" oninput="x.value=parseInt(a.value)+parseInt(b.value)">
    0<input type="range" id="a" value="50">100
    +<input type="number" id="b" value="50">
</form>
=<output form="form" name="x" for="a b"></output>
```

---

### 答案 2（@xuesongcc，0 👍）

输出值。他的作用是可以和input一起使用，for属性绑定inputid
input输入的值，可以在output输出

---

### 答案 3（@weiweiXue，0 👍）

兼容性：Internet Explorer 8 以及更早的版本不支持 <output> 标签。
属性：for form name 
用法：与input标签，form标签联合使用
作用：在form监听oninput事件绑定关联的input值计算方法，输出计算结果。

---

### 答案 4（@nowkizzz，0 👍）

执行计算然后在 <output> 元素中显示结果

---
