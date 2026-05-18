---
id: "fe-2133"
title: "请说说koa的app.use()执行流程"
issue_number: 2133
issue_url: "https://github.com/haizlin/fe-interview/issues/2133"
labels: ["NodeJs"]
created_at: "2020-03-25T00:37:32Z"
direction: "frontend"
category: "nodejs"
---

# 请说说koa的app.use()执行流程

## 题目原文（来自 Issue #2133）

请说说koa的app.use()执行流程
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@ruochuan12，2 👍）

`app.use()`，简单说其实就是把函数存放到`this.middleware`数组里，然后返回实例对象`this`。

`koa2`中详细点，则是判断是generator函数，用`koa-convert`（其实用的是`co`）转换一次，再存放到`this.middleware`数组里。

```js
use(fn) {
    if (typeof fn !== 'function') throw new TypeError('middleware must be a function!');
    if (isGeneratorFunction(fn)) {
      deprecate('Support for generators will be removed in v3. ' +
                'See the documentation for examples of how to convert old middleware ' +
                'https://github.com/koajs/koa/blob/master/docs/migration.md');
      fn = convert(fn);
    }
    debug('use %s', fn._name || fn.name || '-');
    this.middleware.push(fn);
    return this;
  }
```


真正执行是`app.listen`。

具体源码可以看我这篇文章。
[若川：学习 koa 源码的整体架构，浅析koa洋葱模型原理和co原理](https://juejin.im/post/5e69925cf265da571e262fe6)

---

### 答案 2（@zsasjy，0 👍）

洋葱模型，会先执行第一个中间件，遇到await next执行下一个中间件，等待下一个中间件执行完毕后，再执行await next后的代码

---
