---
id: "fe-1380"
title: "请描述下你对translate()方法的理解"
issue_number: 1380
issue_url: "https://github.com/haizlin/fe-interview/issues/1380"
labels: ["css"]
created_at: "2019-10-16T20:37:33Z"
direction: "frontend"
category: "css"
---

# 请描述下你对translate()方法的理解

## 题目原文（来自 Issue #1380）

第184天 请描述下你对translate()方法的理解

## 社区答案（4 条评论）

### 答案 1（@jiang-24-gdufs，0 👍）

transform: translate(x,y,z)控制元素往三个轴方向平移
x是屏幕左上角往右的方向
y是屏幕左上角往下的方向
z是屏幕到人眼的方向


---

### 答案 2（@liugezhou，0 👍）

##### Single length/percentage value
> 一个长度值或百分比表示X轴和Y轴使用一样的值进行二维上的平移。等同于translate() （2D 平移）函数指定单个值。
##### Two length/percentage values
> 两个长度值或百分比表示在二维上分别按照指定X轴和Y轴的值进行的平移。等同于translate() （2D 平移）函数指定两个值。
##### Three length/percentage values
> 三个长度值或百分比表示在三维上分别按照指定X轴、Y轴、Z轴的值进行的平移。等同于translate3d() （3D 平移）函数。

---

### 答案 3（@vkboo，0 👍）

> transform: translate(x,y,z)控制元素往三个轴方向平移
> x是屏幕左上角往右的方向
> y是屏幕左上角往下的方向
> z是屏幕到人眼的方向

有z值得情况是translate3d方法吧

---

### 答案 4（@chuangdev，0 👍）

控制元素 x、y轴方向平移

---
