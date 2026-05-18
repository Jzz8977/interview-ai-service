---
id: "fe-1198"
title: "请说说在什么时候用transition？什么时候使用animation？"
issue_number: 1198
issue_url: "https://github.com/haizlin/fe-interview/issues/1198"
labels: ["css"]
created_at: "2019-09-12T20:35:03Z"
direction: "frontend"
category: "css"
---

# 请说说在什么时候用transition？什么时候使用animation？

## 题目原文（来自 Issue #1198）

第150天 请说说在什么时候用transition？什么时候使用animation？

## 社区答案（2 条评论）

### 答案 1（@Konata9，2 👍）

- `transition` 相当于是个过度动画，需要又过度效果才会触发。一般用来做元素的放大缩小、平移旋转等简单的操作。`transition` 只执行一次，当需要执行多次时，一般会利用 `:hover` 等时机或者使用 `javaScript` 改变类名进行控制。
- `animation` 需要自己设定关键帧，可以做相对复杂的操作，比如延迟、循环播放等。一般在需要比较复杂的情况才会使用 `animation`。

---

### 答案 2（@LinStan，0 👍）

transition 只能设置起始和结束时的样式，用来较为方便的实现类似flash中两个关键帧之间的补间动画效果。transition一般会和js配合使用。
animation 写起来较为麻烦，可以实现循环播放效果，且可以通过0-100%来设置动画过程中的效果变化，即每一帧的效果。

---
