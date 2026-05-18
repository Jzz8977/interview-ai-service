---
id: "fe-1957"
title: "说说你对HTML5中video blob的理解"
issue_number: 1957
issue_url: "https://github.com/haizlin/fe-interview/issues/1957"
labels: ["html"]
created_at: "2020-02-24T20:36:22Z"
direction: "frontend"
category: "js"
---

# 说说你对HTML5中video blob的理解

## 题目原文（来自 Issue #1957）

第315天 说说你对HTML5中video blob的理解
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@xiaoqiangz，0 👍）

Blob 对象表示一个不可变、原始数据的类文件对象。它的数据可以按文本或二进制的格式进行读取，也可以转换成 [ReadableStream](https://developer.mozilla.org/zh-CN/docs/Web/API/ReadableStream) 来用于数据操作。
Blob 表示的不一定是JavaScript原生格式的数据。[File](https://link.zhihu.com/?target=https%3A//developer.mozilla.org/zh-CN/docs/Web/API/File) 接口基于Blob，继承了 blob 的功能并将其扩展使其支持用户系统上的文件。我们可以使用 Blob 对象隐藏真实的资源路径，在一定程度上可以起到数据的加密性，更多的是为了干扰爬虫。比如日常使用的一些音频，视频，图片，我们都可以使用其 Blob 二进制数据流来表征数据，而非使用 uri，就像经常用到的 image src 的 dataUrl。

---
