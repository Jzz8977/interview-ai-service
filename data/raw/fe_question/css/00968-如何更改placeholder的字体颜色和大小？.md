---
id: "fe-968"
title: "如何更改placeholder的字体颜色和大小？"
issue_number: 968
issue_url: "https://github.com/haizlin/fe-interview/issues/968"
labels: ["css"]
created_at: "2019-07-21T20:38:18Z"
direction: "frontend"
category: "css"
---

# 如何更改placeholder的字体颜色和大小？

## 题目原文（来自 Issue #968）

第97天 如何更改placeholder的字体颜色和大小？

## 社区答案（5 条评论）

### 答案 1（@nowherebutup，9 👍）

```html
  <style>
    /* Chrome浏览器 */
    input::-webkit-input-placeholder {
      color: red;
    }

    /* 火狐浏览器 */
    input::-moz-placeholder {
      color: red;
    }

    /* IE */
    input:-ms-input-placeholder {
      color: red;
    }
  </style>
<body>
  <input type="text" placeholder="你好">
</body>
```

---

### 答案 2（@xxf1996，5 👍）

可以通过各个浏览器的特定伪元素或伪类来设置`placeholder`的样式：
- `chrome`：`::-webkit-input-placeholder`
- `firefox`：`::-moz-placeholder`
- `IE`：`:-ms-input-placeholder`

参考文档：[伪元素表单控件默认样式重置与自定义大全 &laquo;  张鑫旭-鑫空间-鑫生活](https://www.zhangxinxu.com/wordpress/2013/06/%e4%bc%aa%e5%85%83%e7%b4%a0-%e8%a1%a8%e5%8d%95%e6%a0%b7%e5%bc%8f-pseudo-elements-style-form-controls/)

---

### 答案 3（@NicholasBaiYa，0 👍）

`::-webkit-input-placeholder { /* WebKit, Blink, Edge */`
`    color:    #909;`
`	font-size: 22px`
`}`

---

### 答案 4（@LinStan，0 👍）

通过每个浏览器不同的属性设置

```
/*chrome*/
::-webkit-input-placeholder{
font-size:15px;
color:red;
}

/*firefox*/
::-moz-placeholder
{
color:green
}

/*IE*/
::ms-input-placeholder
{
color:black
}
```

冒号前面加包含input框对应的选择器即可

---

### 答案 5（@smile-2008，0 👍）

> 通过每个浏览器不同的属性设置
> 
> ```
> /*chrome*/
> ::-webkit-input-placeholder{
> font-size:15px;
> color:red;
> }
> 
> /*firefox*/
> ::-moz-placeholder
> {
> color:green
> }
> 
> /*IE*/
> ::ms-input-placeholder
> {
> color:black
> }
> ```
> 
> 冒号前面加包含input框对应的选择器即可



---
