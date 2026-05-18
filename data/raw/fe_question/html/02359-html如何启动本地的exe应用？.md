---
id: "fe-2359"
title: "html如何启动本地的exe应用？"
issue_number: 2359
issue_url: "https://github.com/haizlin/fe-interview/issues/2359"
labels: ["html"]
created_at: "2020-05-10T20:36:40Z"
direction: "frontend"
category: "html"
---

# html如何启动本地的exe应用？

## 题目原文（来自 Issue #2359）

第391天 html如何启动本地的exe应用？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@summarychm，0 👍）

一般采用自定义浏览器协议的方式实现,可跨平台.
需要exe配合,修改目标机器的注册表.
如果要检测客户端是否已经安装对应的程序,可配合[custom-protocol-detection](https://github.com/ismailhabib/custom-protocol-detection)这个项目.
关键词: detect browser custom proctocl
[参考链接](https://support.shotgunsoftware.com/hc/en-us/articles/219031308-Launching-applications-using-custom-browser-protocols)


---
