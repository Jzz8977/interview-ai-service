---
id: "fe-1133"
title: "z-index有时不起作用的原因是什么？怎么解决？"
issue_number: 1133
issue_url: "https://github.com/haizlin/fe-interview/issues/1133"
labels: ["css"]
created_at: "2019-08-30T20:34:26Z"
direction: "frontend"
category: "css"
---

# z-index有时不起作用的原因是什么？怎么解决？

## 题目原文（来自 Issue #1133）

第137天 z-index有时不起作用的原因是什么？怎么解决？

## 社区答案（3 条评论）

### 答案 1（@EmiyaYang，4 👍）

满足下面任一条件才会形成层叠上下文:
1. 根元素 (HTML),
2. z-index 值不为 "auto"的 绝对/相对定位，
3. 一个 z-index 值不为 "auto"的 flex 项目 (flex item)，即：父元素 display: flex|inline-flex，
4. opacity 属性值小于 1 的元素（参考 the specification for opacity），
5. transform 属性值不为 "none"的元素，
6. mix-blend-mode 属性值不为 "normal"的元素，
7. filter值不为“none”的元素，
8. perspective值不为“none”的元素，
9. isolation 属性被设置为 "isolate"的元素，
10, position: fixed
11, 在 will-change 中指定了任意 CSS 属性，即便你没有直接指定这些属性的值（参考 这篇文章）
12. -webkit-overflow-scrolling 属性被设置 "touch"的元素

---

### 答案 2（@LinStan，1 👍）

1、可能是没有设置position
      解决：设置position为relative,absolute,fixed
2、设置了浮动
      解决：清除浮动
3、父元素position为relative
      解决：设置为absolute

---

### 答案 3（@bobofe，0 👍）

1.未设置属性值非static的定位属性
2.z-index的值为auto
3.子压父
4.比较层级错误

---
