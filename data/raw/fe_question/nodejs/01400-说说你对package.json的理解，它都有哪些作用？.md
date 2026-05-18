---
id: "fe-1400"
title: "说说你对package.json的理解，它都有哪些作用？"
issue_number: 1400
issue_url: "https://github.com/haizlin/fe-interview/issues/1400"
labels: ["NodeJs"]
created_at: "2019-10-18T02:30:48Z"
direction: "frontend"
category: "nodejs"
---

# 说说你对package.json的理解，它都有哪些作用？

## 题目原文（来自 Issue #1400）

说说你对package.json的理解，它都有哪些作用？

## 社区答案（2 条评论）

### 答案 1（@1164226245，0 👍）

每个项目的根目录下面，一般都有一个package.json文件，定义了这个项目所需要的各种模块，以及项目的配置信息（比如名称、版本、许可证等元数据）。npm install 命令根据这个配置文件，自动下载所需的模块，也就是配置项目所需的运行和开发环境。

---

### 答案 2（@zsasjy，0 👍）

package.json是node项目用来记录作者，项目入口，项目描述，项目依赖，启动脚本，项目版本号，项目ip代理，开源许可等其他的项目相关信息，通过package.json可以进行npm包的发布与项目依赖的安装。与之还会存在package-lock.json文件，会具体项目所需依赖的版本等其他信息

---
