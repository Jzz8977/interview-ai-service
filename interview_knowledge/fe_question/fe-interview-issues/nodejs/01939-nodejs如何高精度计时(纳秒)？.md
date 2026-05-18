---
id: "fe-1939"
title: "nodejs如何高精度计时(纳秒)？"
issue_number: 1939
issue_url: "https://github.com/haizlin/fe-interview/issues/1939"
labels: ["NodeJs"]
created_at: "2020-02-20T03:09:18Z"
direction: "frontend"
category: "nodejs"
---

# nodejs如何高精度计时(纳秒)？

## 题目原文（来自 Issue #1939）

nodejs如何高精度计时(纳秒)？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

const start = process.hrtime.bigint();
// 191051479007711n

setTimeout(() => {
  const end = process.hrtime.bigint();
  // 191052633396993n

  console.log(`Benchmark took ${end - start} nanoseconds`);
  // Benchmark took 1154389282 nanoseconds
}, 1000);

---

### 答案 2（@zsasjy，0 👍）

使用process提供的api `process.hrtime.bigint()`
```javascript
const start = process.hrtime.bigint();
setTimeout(() => {
  const end = process.hrtime.bigint();
  console.log(`${end - start}`);
}, 1000);

```



---
