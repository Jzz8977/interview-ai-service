---
id: "fe-597"
title: "display有哪些值？分别说明他们的作用是什么？"
issue_number: 597
issue_url: "https://github.com/haizlin/fe-interview/issues/597"
labels: ["css"]
created_at: "2019-07-10T20:41:58Z"
direction: "frontend"
category: "css"
---

# display有哪些值？分别说明他们的作用是什么？

## 题目原文（来自 Issue #597）

第86天 display有哪些值？分别说明他们的作用是什么？

## 社区答案（9 条评论）

### 答案 1（@xiangshuo1992，3 👍）

MDN，真香
元素盒模型分为 **外部显示模型** 和 **内部显示模型**
```
/* <display-outside> values */
display: block;
display: inline;
display: run-in;

/* <display-inside> values */
display: flow;
display: flow-root;
display: table;
display: flex;
display: grid;
display: ruby;

/* <display-outside> plus <display-inside> values */
display: block flow;
display: inline table;
display: flex run-in;

/* <display-listitem> values */
display: list-item;
display: list-item block;
display: list-item inline;
display: list-item flow;
display: list-item flow-root;
display: list-item block flow;
display: list-item block flow-root;
display: flow list-item block;

/* <display-internal> values */
display: table-row-group;
display: table-header-group;
display: table-footer-group;
display: table-row;
display: table-cell;
display: table-column-group;
display: table-column;
display: table-caption;
display: ruby-base;
display: ruby-text;
display: ruby-base-container;
display: ruby-text-container;

/* <display-box> values */
display: contents;
display: none;

/* <display-legacy> values */
display: inline-block;
display: inline-table;
display: inline-flex;
display: inline-grid;

/* Global values */
display: inherit;
display: initial;
display: unset;
```

---

### 答案 2（@pokerLife，1 👍）

**你们居然忘记 css grid 网格布局**  
```
 display:grid;
```

---

### 答案 3（@smile-2008，1 👍）

> `display:block/inline-block` 给元素转块/转行内块
> `display:inline` 把元素转成内联元素（我很少用到）
> `display:none`让元素消失，不显示
> `display:flex`弹性布局
> 我常用的就是这些



---

### 答案 4（@dondonZh，0 👍）

block 
none
inline-block
initial
table
inline
flex
自己能打出来的只有这些

---

### 答案 5（@xjt31012，0 👍）

`display:block/inline-block` 给元素转块/转行内块
`display:inline`  把元素转成内联元素（我很少用到）
`display:none`让元素消失，不显示
`display:flex`弹性布局
我常用的就是这些

---

### 答案 6（@haizhilin2013，0 👍）

@pokerLife 这提示很是及时

---

### 答案 7（@quitone，0 👍）

block
inline-block
inline
table
table-cell
flex
inline-flex
grid
inline-grid

---

### 答案 8（@nowherebutup，0 👍）

block
inline-block
inline
flex
table
none
------
table-cell
grid
inline-flex

---

### 答案 9（@zxcdsaqwe123，0 👍）

flex block inline inline-block 

---
