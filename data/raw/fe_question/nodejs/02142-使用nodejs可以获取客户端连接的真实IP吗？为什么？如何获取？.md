---
id: "fe-2142"
title: "使用nodejs可以获取客户端连接的真实IP吗？为什么？如何获取？"
issue_number: 2142
issue_url: "https://github.com/haizlin/fe-interview/issues/2142"
labels: ["NodeJs"]
created_at: "2020-03-26T02:57:59Z"
direction: "frontend"
category: "nodejs"
---

# 使用nodejs可以获取客户端连接的真实IP吗？为什么？如何获取？

## 题目原文（来自 Issue #2142）

使用nodejs可以获取客户端连接的真实IP吗？为什么？如何获取？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

/**
 * @getClientIP
 * @desc 获取用户 ip 地址
 * @param {Object} req - 请求
 */
function getClientIP(req) {
    return req.headers['x-forwarded-for'] || // 判断是否有反向代理 IP
        req.connection.remoteAddress || // 判断 connection 的远程 IP
        req.socket.remoteAddress || // 判断后端的 socket 的 IP
        req.connection.socket.remoteAddress;
};

---

### 答案 2（@a62527776a，0 👍）

通常情况下 web服务前会架设一层反向代理
直接获取请求的IP 通常为代理服务器的IP地址

X-Forwarded-For 协议 就是为了识别代理服务器的ip地址

他的格式为 clientIp, proxy1Ip, proxy2Ip, proxy3Ip

每经过一个代理服务器 便会给X-Forwarded-For的值增加一个代理服务器的IP

参考资料：https://zh.wikipedia.org/wiki/X-Forwarded-For



---
