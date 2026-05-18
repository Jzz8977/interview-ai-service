---
id: "fe-1140"
title: "如何让textarea标签中的内容原格式输出？"
issue_number: 1140
issue_url: "https://github.com/haizlin/fe-interview/issues/1140"
labels: ["html"]
created_at: "2019-09-01T20:34:44Z"
direction: "frontend"
category: "html"
---

# 如何让textarea标签中的内容原格式输出？

## 题目原文（来自 Issue #1140）

第139天 如何让textarea标签中的内容原格式输出？

## 社区答案（5 条评论）

### 答案 1（@nowherebutup，1 👍）

 ``` html
<textarea name="demo" id="" cols="30" rows="10">
    <code>
      <span>
        <i></i>
      </span>
      <div></div>
    </code>
  </textarea>
```

---

### 答案 2（@xiangshuo1992，0 👍）

 `white-space: pre;`可以考虑

---

### 答案 3（@467827183，0 👍）

replace正则检测格式然后用对应的标签进行替换，感觉挺符合标题的

---

### 答案 4（@ShuiXinSuoYu，0 👍）

输出？是转成html，在编译成dom？


---

### 答案 5（@liuam007，0 👍）

不知道是不是我理解错误了，
`    <textarea name="demo" id="" cols="30" rows="10">
dfjsk
            fsdfsd
        sdfsdfs   sdf   sdfsdfs
    </textarea>`

直接这样也可以原样输出

---
