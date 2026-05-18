---
id: "fe-975"
title: "HTML5的页面可见性（Page Visibility）有哪些应用场景？"
issue_number: 975
issue_url: "https://github.com/haizlin/fe-interview/issues/975"
labels: ["html"]
created_at: "2019-07-23T20:32:41Z"
direction: "frontend"
category: "html"
---

# HTML5的页面可见性（Page Visibility）有哪些应用场景？

## 题目原文（来自 Issue #975）

第99天 HTML5的页面可见性（Page Visibility）有哪些应用场景？

## 社区答案（4 条评论）

### 答案 1（@shuai4983958，5 👍）


## 2019-07-24 HTML5的页面可见性（Page Visibility）
```javascript
 document.visibilityState属性
```
#### 产生的原因: 
 1. 不能触发unload,pageHide事件的时候
手机端切换到最近任务界面,点击另一个APP,
 2. 手机端直接按home键返回主屏幕;
 3. PC端最小化,

#### 使用的场景:
 1. 停止与服务器的轮询
 2. 停止页面音视频

#### 属性值：字符串
```javascript
  hidden：页面彻底不可见。
  visible：页面至少一部分可见。
```

#### 触发的事件:
```javascript
 document.onvisibilitychange
 document.addEventListener('visibilitychange',  ()=> {
  // 用户当前页面不可见（离开或者后端或者最小化，或者页签切换）
  if (document.visibilityState === 'hidden') {
    document.title = '页面不可见';
  }

  // 用户打开或回到页面
  if (document.visibilityState === 'visible') {
    document.title = '页面可见';
  }
});
```

#### 页面卸载：
 1. 页面可见时，用户强制关闭 Tab 页。
 2. 页面可见时，（tab页签切换）。
 3. 页面不可见时，用户或系统关闭浏览器窗口。

```javascript
  hidden：页面彻底不可见。
  visible：页面至少一部分可见。
```

#### 用户正在离开页面。常用的方法是监听下面三个事件。
```javascript
  1、visibilitychange
    visibilitychange事件比pagehide、beforeunload、unload事件更可靠，所有情况下都会触发（从visible变为hidden）。因此，可以只监听这个事件，运行页面卸载时需要运行的代码，不用监听后面那三个事件。
  2、beforeunload
    事件只有一种适用场景，就是用户修改了表单，没有提交就离开当前页面，不会缓存当前页面
  3、unload
    unload事件在任何情况下都不必监听，不会缓存当前页面
  4、pagehide
  （大家可以补充一下，没有特别明显的定义）
```

#### 注意:
 1. document.visibilityState属性只针对顶层窗口，内嵌的iframe页面的document.visibilityState属性由顶层窗口决定。
 2. 使用 CSS 属性隐藏iframe页面（比如display: none;），并不会影响内嵌页面的可见性。


#### 参考链接:
 [Page Visibility API 教程](http://www.ruanyifeng.com/blog/2018/10/page_visibility_api.html). 

---

### 答案 2（@nowherebutup，1 👍）

### document.visibilityState属性
- 产生的原因: 不能触发unload,pageHide事件的时候
   - 手机端切换到最近任务界面,点击另一个APP,
   - 手机端直接按home键返回主屏幕;
   - PC端最小化,
- 使用的场景: 
   - 停止与服务器的轮询
   - 停止页面音视频
### 触发的事件:document.onvisibilitychange

---

### 答案 3（@HCLQ，1 👍）

可以用在手机端打开网页唤起原生app的流程里, 网页是无法直接得知app是否成功打开,决定是否后续要再唤起appstore之类的操作,可以利用这个在唤起app后延迟判断是否网页被隐藏,隐藏了就表示打开成功了

---

### 答案 4（@tiyunchen，0 👍）

document.hidden 来判断页面是否处于可见，项目有个功能恰好用到这个。
比如播放视频的时候，你离开这个页面我就要停止播放。

---
