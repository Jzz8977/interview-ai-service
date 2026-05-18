---
id: "fe-1754"
title: "HTML5如何隐藏video元素的控制栏、全屏按钮？"
issue_number: 1754
issue_url: "https://github.com/haizlin/fe-interview/issues/1754"
labels: ["html"]
created_at: "2020-01-09T20:36:24Z"
direction: "frontend"
category: "html"
---

# HTML5如何隐藏video元素的控制栏、全屏按钮？

## 题目原文（来自 Issue #1754）

第269天 HTML5如何隐藏video元素的控制栏、全屏按钮？
作者：xiangshuo1992
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@forever-z-133，0 👍）

有的 webkit 能隐藏，这就很看浏览器支持了，移动端的 video 组件就是雪崩。

---

### 答案 2（@zhaofeipeter，0 👍）

将&lt;video width="800px" height="400px" id="vid" src="a.mp4" controls="controls"&gt;
中的controls="controls"删掉

---

### 答案 3（@Wyt-GitHub8000，0 👍）

在 HTML5 中，可以通过控制 video 元素的控制栏和全屏按钮来实现更加定制化的视频播放体验。可以使用以下两种方式隐藏 video 元素的控制栏和全屏按钮：

在 video 标签中设置 controls 属性为 false，这样就可以隐藏控制栏，示例代码如下：
<video src="video.mp4" controls="false"></video>

在 CSS 文件中设置以下样式：
/* 隐藏 video 控制栏 */
video::-webkit-media-controls {
  display: none !important;
}
video::-webkit-media-controls-enclosure {
  display: none !important;
}
video::-webkit-media-controls-panel {
  display: none !important;
}
/* 隐藏 video 全屏按钮 */
video::-webkit-media-controls-fullscreen-button {
  display: none !important;
}

需要注意的是，第二种方式仅适用于 Webkit 浏览器（如 Chrome、Safari 等），其他浏览器可能需要使用不同的样式来实现类似的效果。

---
