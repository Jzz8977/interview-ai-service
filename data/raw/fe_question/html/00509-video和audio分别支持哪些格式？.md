---
id: "fe-509"
title: "video和audio分别支持哪些格式？"
issue_number: 509
issue_url: "https://github.com/haizlin/fe-interview/issues/509"
labels: ["html"]
created_at: "2019-06-26T20:34:07Z"
direction: "frontend"
category: "html"
---

# video和audio分别支持哪些格式？

## 题目原文（来自 Issue #509）

第72天 video和audio分别支持哪些格式？

## 社区答案（4 条评论）

### 答案 1（@git710，2 👍）

+ **video**:  MP4、WebM、Ogg
+ **audio**: MP3、Wav、Ogg


---

### 答案 2（@smile-2008，2 👍）

> * **video**:  MP4、WebM、Ogg
> * **audio**: MP3、Wav、Ogg



---

### 答案 3（@FurryWolfX，1 👍）

> * **video**:  MP4、WebM、Ogg
> * **audio**: MP3、Wav、Ogg

补充一下，上面说的并不完全正确。MP4只是容器格式，而不是真正的编码格式。MPEG-4、H264、H265这些编码都可以放入 `*.MP4`，但是就以H265为例，因为较新，部分较旧的浏览器就不支持。
所以并不是说只要是MP4格式就一定能播放的。

---

### 答案 4（@jiamianmao，0 👍）

这个还要区分移动端还是PC端。

移动端里 iOS 还是 Android 都是支持 m3u8 的。

---
