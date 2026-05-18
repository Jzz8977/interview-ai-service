---
id: "fe-2710"
title: "说说MutationObserver的应用场景有哪些？"
issue_number: 2710
issue_url: "https://github.com/haizlin/fe-interview/issues/2710"
labels: ["js"]
created_at: "2020-07-29T20:39:04Z"
direction: "frontend"
category: "js"
---

# 说说MutationObserver的应用场景有哪些？

## 题目原文（来自 Issue #2710）

第471天 说说MutationObserver的应用场景有哪些？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

MutationObserver用于监视Dom节点的变动情况，例：<br /><br />// 选择需要观察变动的节点<br />const targetNode = document.getElementById('some-id');<br />// 观察器的配置（需要观察什么变动）<br />const config = { attributes: true, childList: true, subtree: true };<br />// 当观察到变动时执行的回调函数<br />const callback = function(mutationsList, observer) {<br />    // Use traditional 'for loops' for IE 11<br />    for(let mutation of mutationsList) {<br />        if (mutation.type === 'childList') {<br />            console.log('A child node has been added or removed.');<br />        }<br />        else if (mutation.type === 'attributes') {<br />            console.log('The ' + mutation.attributeName + ' attribute was modified.');<br />        }<br />    }<br />};<br />// 创建一个观察器实例并传入回调函数<br />const observer = new MutationObserver(callback);<br /><br />// 以上述配置开始观察目标节点<br />observer.observe(targetNode, config);<br /><br />// 之后，可停止观察<br />observer.disconnect();

---

### 答案 2（@zhizhiyaya，0 👍）

性能统计、白屏统计、页面元素展示 自动化 埋点 

---
