---
id: "fe-1430"
title: "用原生js实现类似getElementsByClassName的方法，不能使用querySelectorAll"
issue_number: 1430
issue_url: "https://github.com/haizlin/fe-interview/issues/1430"
labels: ["js"]
created_at: "2019-10-22T20:38:28Z"
direction: "frontend"
category: "js"
---

# 用原生js实现类似getElementsByClassName的方法，不能使用querySelectorAll

## 题目原文（来自 Issue #1430）

第190天 用原生js实现类似getElementsByClassName的方法，不能使用querySelectorAll

## 社区答案（3 条评论）

### 答案 1（@Evansy，6 👍）

```js
function getElementsByClassName(className)
    const tags = document.getElementsByTagName('*');
    const tempTags = [];
    for(let i=0, len = tags.length; i< len; i++)
    {
        let tag = tags[i];
        tag.classList.contains(className) && tempTags.push(tag)
    }
    return tempTags;
}
```

---

### 答案 2（@ZhaoHongzcyh，0 👍）

实现的方式有很多种，楼上用了document.getElementsByTagName, 那我这里就用document.all

---

### 答案 3（@xudihui，0 👍）

//正则实现
```js
function getElementsByClassName(className){
    const tags = document.getElementsByTagName('*');
    const reg = new RegExp("\\b" + className + "\\b");
    const tempTags = [];
    for(let i=0, len = tags.length; i< len; i++)
    {
        let tag = tags[i];
        reg.test(tag.className) && tempTags.push(tag)
    }
    return tempTags;
}
```



---
