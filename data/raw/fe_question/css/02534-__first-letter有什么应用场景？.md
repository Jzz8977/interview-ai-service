---
id: "fe-2534"
title: "::first-letter有什么应用场景？"
issue_number: 2534
issue_url: "https://github.com/haizlin/fe-interview/issues/2534"
labels: ["css"]
created_at: "2020-06-18T20:38:24Z"
direction: "frontend"
category: "css"
---

# ::first-letter有什么应用场景？

## 题目原文（来自 Issue #2534）

第430天 ::first-letter有什么应用场景？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

1. OL定义的列表类型有限制，比如不能定义汉字的“一、二、三”，我们只好手动来输入这些字符。这时候就可以使用first-letter伪类。<br />2. display的属性会影响到first-letter伪类的效果。<br />3. 辅助类 字符单独出现时，first-letter不会生效 例如 &lt;p&gt;????&lt;/p&gt;  // 内容不会发生变化。<br />4. 辅助类 字符 ＋ 内容，first-letter会对所有内容生效 例如&lt;p&gt;????辅助字符&lt;/p&gt; //内容全部发生变化。<br />5. 以辅助类字符开头的，辅助类字符相当于赠品，会随着内容的首字母变化。<br />

---

### 答案 2（@censek，0 👍）

#### 段落首字放大效果
```css
p:first-letter {
  font-size: 2em;
}
```
```html
<p>This is a test article. This is a test article.</p>
<p>这是一个测试</p>
```

---
