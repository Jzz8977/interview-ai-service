---
id: "fe-1363"
title: "你有用过HTML5的track标签吗？说说它的运用场景有哪些？"
issue_number: 1363
issue_url: "https://github.com/haizlin/fe-interview/issues/1363"
labels: ["html"]
created_at: "2019-10-12T20:36:14Z"
direction: "frontend"
category: "html"
---

# 你有用过HTML5的track标签吗？说说它的运用场景有哪些？

## 题目原文（来自 Issue #1363）

第180天 你有用过HTML5的track标签吗？说说它的运用场景有哪些？

## 社区答案（2 条评论）

### 答案 1（@zhu-ting，0 👍）

The track element is used as a child of the media elements audio and video. 
It lets you specify timed text tracks (or time-based data), for example to automatically handle subtitles. 
The tracks are formatted in WebVTT format (.vtt files) — Web Video Text Tracks or Timed Text Markup Language (TTML).
```
<video controls width="250"
       src="/media/examples/friday.mp4">

    <track default kind="captions"
           srclang="en"
           src="/media/examples/friday.vtt"/>

    Sorry, your browser doesn't support embedded videos.
</video>
```

---

### 答案 2（@mjhcc365，0 👍）

track元素可以为使用video元素播放的视频或使用audio元素播放的音频添加字幕。写在video或audio元素内部。

如果使用<source>标记描述媒体文件，则<track>标记必须被书写在<source>标记之后。track元素是一个空元素，其开始标记与结束标记之间不包含任何内容。

**属性**
default：默认轨道。（值：default）。default属性用于通知浏览器在用户没有选择使用其他字幕文件的时候可以使用当前 track文件

kind：文本轨道的文本类型（值：captions、chapters、descriptions、metadata、subtitles）。kind属性用于指定字幕文件(即用于存放字幕、章节标题、说明文字或元数据的文件) 的种类。可以对kind属性指定的属性值为subtitles、captions、descriptions、chapters与metadata

label：文本轨道的标签和标题（值：text）。

src：轨道文件的URL，必选属性（值：URL）。src属性用于指定字幕文件的存放路径，该属性是一个必须使用的属性。src属性的属性值可以是一个绝对URL路径，也可以是一个相对URL路径。

srclang：轨道文本数据的语言。（值：language_code ）。srclang属性用于指定字幕文件的语言。例如，srclang="en" 和srclang="zh-cn"分别表示字幕文件为英语和汉语。

**浏览器支持**（这里提一下是因为w3c说目前主流浏览器不支持）
Internet Explorer 10, Chrome 以及 Opera 支持 <track> 标签。

[参考文档](https://www.yjro.com/305638.html)

---
