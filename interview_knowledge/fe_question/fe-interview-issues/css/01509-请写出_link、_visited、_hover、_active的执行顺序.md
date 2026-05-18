---
id: "fe-1509"
title: "请写出:link、:visited、:hover、:active的执行顺序"
issue_number: 1509
issue_url: "https://github.com/haizlin/fe-interview/issues/1509"
labels: ["css"]
created_at: "2019-11-11T20:37:42Z"
direction: "frontend"
category: "css"
---

# 请写出:link、:visited、:hover、:active的执行顺序

## 题目原文（来自 Issue #1509）

第210天 请写出:link、:visited、:hover、:active的执行顺序
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（5 条评论）

### 答案 1（@jsThin，19 👍）

爱恨原则，LoVe HAte

---

### 答案 2（@suoling，8 👍）

- **:link**(未访问链接)，**:visited**(已访问的链接)，**:hover**(鼠标悬停)，**:active**(鼠标按下)
- a标签伪类 **正确的顺序** 是：`lvha`(:link--:visited--:hover--:active)
- 上述那样的执行顺序，**其实本质还是“同等优先权的样式，写在后边的会覆盖前边”，a标签的伪类只不过是又结合了不同的动作顺序，动作的触发顺序决定了伪类的顺序必须按lvha来写。**
-  因为前2者两种状态是常态，而后2者是即时状态，当即时状态触发时，要覆盖常态，所以2个即时状态要放在后边；
- 因为在常态下：如果a标签被访问过后，就要呈现被访问过的状态，所以visited 要放在link后边；
- 因为鼠标按下时，伴随着悬停的a标签上，所以要想active覆盖hover，就必须把active放后边；
- **另外 :link 和 a 的样式有可能会冲突**
- **注意：** 当 <a> 标签的 href 属性为空的时候，:link样式不会生效；当 <a> 标签的 href 属性不为空的时候，:link 样式才会生效，这时候，如果 <a> 标签正常样式 和 a：link 冲突了的话，以写在后面的那个为准；

---

### 答案 3（@wheatup，3 👍）

* `:link`
  > 未访问链接
* `:visited `
  > 已访问的链接
* `:hover `
  > 鼠标悬停
* `:active `
  > 鼠标按下

顺带一提，可交互式的组件还有一个
* `:focus `
  > 选中状态（鼠标点击、TAB键）

---

### 答案 4（@neilyoTracer，0 👍）

lvha
link visited hover active

---

### 答案 5（@cxwht，0 👍）

爱恨原则的大佬厉害了

---
