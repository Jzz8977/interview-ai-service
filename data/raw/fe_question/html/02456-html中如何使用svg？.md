---
id: "fe-2456"
title: "html中如何使用svg？"
issue_number: 2456
issue_url: "https://github.com/haizlin/fe-interview/issues/2456"
labels: ["html"]
created_at: "2020-06-01T20:36:30Z"
direction: "frontend"
category: "html"
---

# html中如何使用svg？

## 题目原文（来自 Issue #2456）

第413天 html中如何使用svg？
#93
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@aoguoxiang，0 👍）

1.img标签引入
<img src="picture.svg">chrome显示不全问题（有时会显示完整）；IE，火狐，safari正常

移动端缩放文字比例失调问题处理：

svg文件中给所有的text标签加上text-rendering="geometricPrecision"

2.使用css作为背景图片
div{background:url("picture.svg") no-repeat center top;background-size:contain;}

chrome显示不全问题（有时会显示完整），IE，火狐，safari显示正常；

移动端缩放文字比例失调问题处理：

svg文件中给所有的text标签加上text-rendering="geometricPrecision"

缺点是不能根据svg背景图自适应大小

3.object标签引入
chrome，IE9以上正常，火狐不显示，safari不能等比缩放出现滚动条

移动端文字可以等比缩放

4.embed标签引入
<embed src="picture.svg" width="100%" height="100%" type="image/svg+xml" pluginspage="http://www.adobe.com/svg/viewer/install/" />

chrome，IE，火狐正常；safari不能等比缩放出现滚动条

移动端文字可以等比缩放

同一个页面，object标签一定要放在最后，否则其之后的标签浏览器中不出现

---

### 答案 2（@OriX0，0 👍）

##### 1-使用embed标签 推荐

优点

- 主流浏览器都支持
- 允许使用脚本

缺点

- 不推荐在HTML4和XHTML中使用

语法

```html
    <embed src="svg File Path" type="image/svg+xml" width="width" height="height"  pluginspage="要加载的插件地址">
```

##### 2-使用object标签

优点

- 主流浏览器都支持
- HTML4标准标签 兼容性较好

缺点

- 不允许使用脚本

语法

```html
<object data="svg File Path" width="width" height="height"></object>
```
##### 3-使用iframe标签

优点

- 主流浏览器都支持
- 允许使用脚本

缺点

- 不推荐在HTML4和XHTML中使用
- 会出现滚动条  

语法

```html
 <iframe src="svg File Path" width="width" height="height" pluginspage="plugin path"></iframe>
```

##### 4-直接嵌入  常用 推荐

语法 

直接复制svg文件中的文本

```html
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ...></svg>
```

##### 5-a链接跳转 作为href属性

语法

```html
<a href='svg file path'>VIEW SVG</a>
```

---

### 答案 3（@censek，0 👍）

import 引入组件

```js
import Logo from "~/assets/images/xxx.svg";

export default {
  components: {
    Logo
  },
}
```
```vue
 <Logo />
```

---
