---
id: "fe-86"
title: "请说说`<script>`、`<script async>`和`<script defer>`的区别"
issue_number: 86
issue_url: "https://github.com/haizlin/fe-interview/issues/86"
labels: ["html"]
created_at: "2019-05-10T20:33:32Z"
direction: "frontend"
category: "html"
---

# 请说说`<script>`、`<script async>`和`<script defer>`的区别

## 题目原文（来自 Issue #86）

第25天 请说说`<script>`、`<script async>`和`<script defer>`的区别

## 社区答案（12 条评论）

### 答案 1（@tzjoke，25 👍）

![](https://i.stack.imgur.com/wfL82.png)

---

### 答案 2（@Konata9，3 👍）

单纯的 `<script>` 会阻塞 DOM 的渲染，如果放在 `<head>` 标签中，对页面的显示会有延迟。如果是用过 `src` 引入外部资源时，浏览器会先停止解析下载外部资源，之后再执行其中的 `javaScript`（即立即加载并渲染）。

在添加 `async` 或者 `defer` 之后，`<script>` 的下载不会阻塞 DOM 的渲染。两者的区别如下：

- `async` 在脚本下载完成后立即执行（此时会阻塞 DOM 的渲染），并且多个 `async` 脚本存在时，执行的顺序取决于下载完成的顺序。因此对于有前后依赖关系的脚本（比如 jQuery 以及依赖 jQuery 的组件库，就不适合 `async`）
- `defer` 在的脚本执行放在 DOM 渲染之后（对于老的浏览器如果不支持 `defer` 就不行了）。并且多个脚本时，其执行顺序时按照引入顺序执行的。比较符合实际项目众多的需求，但为了兼容老版本浏览器，最佳的实践还是把 `<script>` 放在 `</body>` 前。

三者在浏览器渲染时的区别：
![](http://segmentfault.com/img/bVcQV0)

参考文章：
[スクリプトの非同期読み込み(async, defer の違い)](https://www.wakuwakubank.com/posts/614-javascript-async-defer/)
[defer 和 async 的区别](https://segmentfault.com/q/1010000000640869)


---

### 答案 3（@yxkhaha，1 👍）

* <script> : 加载的时候是同步的会阻塞后面代码的执行，加载立即执行。
* <script async>: 异步加载，加载和执行是并行的。
* <script defer>: 异步加载，需等到所有文档加载完才执行。

---

### 答案 4（@Mojitooooooooo，1 👍）

<script defer>表示立即下载，但延迟执行（文档完成解析后）<script async>告知浏览器可以在允许的情况下异步执行脚本（这两个属性无法应用于内联系的script）

---

### 答案 5（@blueRoach，1 👍）

\<script>从上到下依次执行加载，需要等待此脚本加载完成时再进行后续加载，会阻塞后续执行
\<script async>加载时可以继续往下执行，异步的
\<script defer>遇到此标签时，延时到页面加载完成后执行，异步的

---

### 答案 6（@naokimidori，0 👍）

1. <script>立即加载并执行相应的脚本。会阻塞后面的文档加载；
2. <script async>异步加载，脚本执行和后续文档代码加载同时进行；
3. <script defer>异步加载，脚本的执行需等倒所有文档加载完才执行。

  



---

### 答案 7（@690797590，0 👍）

参照图解：https://camo.githubusercontent.com/3cfc9c7f3ff4185cd5c2d9d40c03e942b98c6dfd/68747470733a2f2f692e737461636b2e696d6775722e636f6d2f77664c38322e706e67

1.script在执行的时候会阻塞 DOM 的渲染。
2.页面内内联的script标签，加载时立即执行所以会阻塞下面页面的渲染。
3. async异步加载，加载成功立即执行。
4. defer异步加载，但等到文档加载完成后才执行。
5.async、defer这两个属性无法应用于内联script。

---

### 答案 8（@powerdong，0 👍）

- 默认
默认情况下加载script标签内容会阻塞后边代码的执行，加载后立即执行
- defer
defer属性表明脚本在执行时不会影响页面的构造，脚本会被延迟到整个页面解析完毕后在运行（延迟执行，异步加载）
- async
async属性只适合与外部脚本文件，标记为async的脚本并不保证按照指定他们的先后顺序执行（加载完就执行）

---

### 答案 9（@CoderLeiShuo，0 👍）

#### 细说异步加载和延迟加载

说到`<script>`标签，那么它是具有两个属性的，`async`异步加载和`defer`延迟加载

![](https://camo.githubusercontent.com/e11610692fe3387076102f1c33695117a86a9712/68747470733a2f2f63646e2e6e6c61726b2e636f6d2f79757175652f302f323032302f706e672f3237353937302f313538333035333939303933392d64373239393664302d336532362d343533312d383832322d6361633336363730396335332e706e67)

##### `<script>`

当`script`标签放在`head`中，并且这个`script`标签只有`scr`属性引入外部`js`文件的情况下，`HTML`文件开始渲染，直到命中`script`标签，此时解析将停止，并发现一个请求获取该文件并执行。执行结束之前继承渲染`HTML`标签。

![](https://camo.githubusercontent.com/e6206147fe9ab3761441138f50c5628908268454/68747470733a2f2f63646e2e6e6c61726b2e636f6d2f79757175652f302f323032302f706e672f3237353937302f313538333035343037313738342d30653264386337332d646435372d346563632d626339332d6234316265623332343235662e706e67)

##### `<script async>`

`async`表示的意思是**异步**加载`JavaScript`文件。

使用`async`会在HTML解析期间下载文件，并在下载完成后暂停`HTML`的解析，执行下载的外部`js`文件，执行后继续解析`HTML`。

![](https://camo.githubusercontent.com/c493ef48952327401d306d82db993e0a447386ae/68747470733a2f2f63646e2e6e6c61726b2e636f6d2f79757175652f302f323032302f706e672f3237353937302f313538333035343137313033392d62656336316664382d333130642d343132642d393364382d3162343162613062333530612e706e67)

##### `<script defer>`

`defer`表示的意思是在HTML文档解析之后在执行加载完成的`JavaScript`文件。

它和`async`的区别是，同样在`HTML`解析期间下载外部的`js`文件，但是下载完成后不会立即执行`js`脚本文件，而是等到`HTML`解析完成后才执行它。即在`DOMContentLoaded`之间执行已下载的外部`js`文件

![](https://camo.githubusercontent.com/792ee8a00746bc7c54037d8f24abc944e90dc5eb/68747470733a2f2f63646e2e6e6c61726b2e636f6d2f79757175652f302f323032302f706e672f3237353937302f313538333035343235313738362d30643264356330662d666334322d343936622d616137302d6234626138353437646366382e706e67)

---

### 答案 10（@smile-2008，0 👍）

<script> : 加载的时候是同步的会阻塞后面代码的执行，加载立即执行。
<script async>: 异步加载，加载和执行是并行的。
<script defer>: 异步加载，需等到所有文档加载完才执行。


---
