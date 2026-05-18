---
id: "fe-2595"
title: "如何使用nodejs对base64进行编解码？"
issue_number: 2595
issue_url: "https://github.com/haizlin/fe-interview/issues/2595"
labels: ["NodeJs"]
created_at: "2020-07-03T04:16:34Z"
direction: "frontend"
category: "nodejs"
---

# 如何使用nodejs对base64进行编解码？

## 题目原文（来自 Issue #2595）

如何使用nodejs对base64进行编解码？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（4 条评论）

### 答案 1（@raylhx，1 👍）

```
const str = 'hi'

//编码
const buff = Buffer.from(str, 'utf-8')
console.log(buff)

const base64 = buff.toString('base64')
console.log(base64)

// 解码
const buff2 = Buffer.from(base64, 'base64')
console.log('---', buff2)

const str2 = buff2.toString('utf-8')
console.log('---', str2)
```
node文档：http://nodejs.cn/api/buffer.html#buffer_buffer

---

### 答案 2（@alanhe421，0 👍）

轮子， https://www.npmjs.com/package/js-base64

---

### 答案 3（@zsasjy，0 👍）

将字符解析为8字节的二进制数，将3个8位二进制数 转为 4个6位二进制数，然后转为10进制根据A-Z，a-z，+，/找到对应位置，获取对应字母。最后3位字符得到4位base64编码结果

---

### 答案 4（@haizhilin2013，0 👍）

呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜

---
