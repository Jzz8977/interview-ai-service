---
id: "fe-2817"
title: "使用js如何创建一个private方法？"
issue_number: 2817
issue_url: "https://github.com/haizlin/fe-interview/issues/2817"
labels: ["js"]
created_at: "2020-08-23T20:39:31Z"
direction: "frontend"
category: "js"
---

# 使用js如何创建一个private方法？

## 题目原文（来自 Issue #2817）

第496天 使用js如何创建一个private方法？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@wheatup，0 👍）

可以利用闭包实现这一点：
```javascript
const foo = (() => {
  const bar = () => {
    console.log('这是私有方法');
  };

  return () => {
    bar();
  };
})();

foo();
```

----

另外一提，根据tc39的[私有方法提案](https://github.com/tc39/proposal-private-methods)目前已进入Stage 3阶段，目测很快就会在个大浏览器和node等其他js环境实装，其语法如下：
```javascript
class Foo {
  #bar() {
    console.log('这是私有方法');
  }

  baz() {
    this.#bar();  // 允许
  }
}

new Foo().#bar(); // 不允许
```

---
