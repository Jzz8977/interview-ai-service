---
id: "fe-1862"
title: "写一个方法，实现使用canvas播放视频？"
issue_number: 1862
issue_url: "https://github.com/haizlin/fe-interview/issues/1862"
labels: ["js"]
created_at: "2020-02-04T20:40:21Z"
direction: "frontend"
category: "js"
---

# 写一个方法，实现使用canvas播放视频？

## 题目原文（来自 Issue #1862）

第295天 写一个方法，实现使用canvas播放视频？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@this-spring，0 👍）

## canvas draw by argb
```
// height、height 代表视频宽和高
function drawArgb(argb, width, height, ctx) {
        const imageData = ctx.createImageData(width, height);
        imageData.data.set(realdata);
        ctx.putImageData(imageData, 0, 0, 0, 0, width, height);
}
```

## canvas draw by video
```
    function drawVideo(srcvideo,  width, height, ctx) {
        ctx.drawImage(srcvideo, 0, 0, width, height)
        requestAnimationFrame(() => {
            playCanvas(srcvideo,  width, height, ctx)
        })
    }
```

注：没有写fps控制

---
