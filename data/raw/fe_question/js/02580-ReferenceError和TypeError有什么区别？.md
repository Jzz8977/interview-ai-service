---
id: "fe-2580"
title: "ReferenceError和TypeError有什么区别？"
issue_number: 2580
issue_url: "https://github.com/haizlin/fe-interview/issues/2580"
labels: ["js"]
created_at: "2020-06-29T20:51:15Z"
direction: "frontend"
category: "js"
---

# ReferenceError和TypeError有什么区别？

## 题目原文（来自 Issue #2580）

第441天 ReferenceError和TypeError有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（7 条评论）

### 答案 1（@wheatup，3 👍）

### `ReferenceError`

指的是引用出错，比如尝试访问未定义的变量，或者提前访问无提升的变量，都会引发这个错误：

```javascript
console.log(foo);  // ReferenceError: foo is not defined
let foo = 1;
```

### `TypeError`

指的是类型出错。

众所周知JavaScript是一个弱类型的语言，这既是它的优点，也经常被人诟病。你永远也不知道 `a + b` 是在做数值加减还是字符串拼接，而且似乎 `a + b` 几乎从来也不会报错。

而tc39自 ES5 到 ES6 以来，将 `TypeError` 的频率几乎翻了4倍之多。目的就是为了规范和强调类型这一概念，避免过于模糊类型这一概念导致JavaScript对于语义的不确定性。

```javascript
Symbol() + 1; // TypeError: Cannot convert a Symbol value to a number

({ toString: () =>({}) }) + 'a';  // TypeError: Cannot convert object to primitive value
```

这样使得JavaScript更为规范，当一个方法的参数需要一个 `number` 但却收到了一个 `object`，与其让它返回 `NaN`，不如果断地抛出 `TypeError` 吧。

---

### 答案 2（@YoungZIC，0 👍）

官网有严重bug啊，查看评论那一块一直让登录，也成功不了

---

### 答案 3（@haizhilin2013，0 👍）

> 官网有严重bug啊，查看评论那一块一直让登录，也成功不了

好的，感谢反馈

---

### 答案 4（@haizhilin2013，0 👍）

@haizhilin2013

> > 官网有严重bug啊，查看评论那一块一直让登录，也成功不了
> 
> 好的，感谢反馈

刚测试，是可以登录成功的，不知道你那能否方便截个图看看



---

### 答案 5（@YoungZIC，0 👍）

@haizhilin2013

> @haizhilin2013
> 
> > > 官网有严重bug啊，查看评论那一块一直让登录，也成功不了
> > 
> > 好的，感谢反馈
> 
> 刚测试，是可以登录成功的，不知道你那能否方便截个图看看
> 
> 

我刚才试了下没有那个bug了，可能是网速的原因吧，但是详情页的个人中心头像点击跳转404

---

### 答案 6（@haizhilin2013，0 👍）

> @haizhilin2013
> 
> > @haizhilin2013
> > > > 官网有严重bug啊，查看评论那一块一直让登录，也成功不了
> > > 
> > > 
> > > 好的，感谢反馈
> > 
> > 
> > 刚测试，是可以登录成功的，不知道你那能否方便截个图看看
> 
> 我刚才试了下没有那个bug了，可能是网速的原因吧，但是详情页的个人中心头像点击跳转404

因为官网没有保存个人的头像，获取的是github的头像，但github头像会经常挂掉，这是个问题，感谢反馈

---

### 答案 7（@d4c-27，0 👍）

SyntaxError（语法错误）          ReferenceError（引用错误）：引用了不存在的变量      RangeError（范围错误）：超出有效范围      TypeError（类型错误）：对原始类型的值使用new命令、调用对象不存在的方法     URLError（URL错误）      EvalError（eval错误）：eval函数没有被正确执行

---
