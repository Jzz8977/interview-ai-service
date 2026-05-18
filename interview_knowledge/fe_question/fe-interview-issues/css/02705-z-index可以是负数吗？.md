---
id: "fe-2705"
title: "z-index可以是负数吗？"
issue_number: 2705
issue_url: "https://github.com/haizlin/fe-interview/issues/2705"
labels: ["css"]
created_at: "2020-07-28T20:38:06Z"
direction: "frontend"
category: "css"
---

# z-index可以是负数吗？

## 题目原文（来自 Issue #2705）

第470天 z-index可以是负数吗？
#91，#1133
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@paultyh，2 👍）

可以，一般情况下子元素的层级一直是在父元素之上的。但是当父元素有background属性时另算。
```
.father {
  position: relative;
  width: 100px;
  height: 100px;
  background-color: red;
  z-index: auto;//系统预设
}

.son {
  position: absolute;
  width: 10px;
  height: 10px;
  top: 0;
  left: 0;
  background-color: blue;
  z-index:-1;
}
```

```
<div class="father">
  <div class="son"></div>
</div>
```

![aVvHHI.png](https://s1.ax1x.com/2020/07/29/aVvHHI.png)


运行如上图所示，son蓝色方块被隐藏到father背景之后了

当父元素z-index被更改为auto以外的值时，son蓝色方块就在father背景之上，如下图
![aVxqsJ.png](https://s1.ax1x.com/2020/07/29/aVxqsJ.png)

---

### 答案 2（@AlisaWJ，0 👍）

可以设为负数，
如果父元素没有设置z-index，子元素设为-1：子元素会被父元素覆盖；
如果父元素设置z-index：1，子元素设为-1：子元素会被父元素中的其他子元素覆盖，即子元素的层级低于其他子元素的层级

---
