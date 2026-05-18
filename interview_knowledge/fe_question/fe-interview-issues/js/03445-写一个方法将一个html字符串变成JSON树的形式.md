---
id: "fe-3445"
title: "写一个方法将一个html字符串变成JSON树的形式"
issue_number: 3445
issue_url: "https://github.com/haizlin/fe-interview/issues/3445"
labels: ["js"]
created_at: "2021-01-15T20:39:25Z"
direction: "frontend"
category: "js"
---

# 写一个方法将一个html字符串变成JSON树的形式

## 题目原文（来自 Issue #3445）

第641天 写一个方法将一个html字符串变成JSON树的形式
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@LeoHongyi，0 👍）

function converter (element, json) {
    let res = {}
    
    if (typeof element === 'string') {
       if (window.DOMParser) {
          parser = new DOMParser()
          docNode = parser.parseFromString(element, "text/xml")
       }
      element = docNode.firstChild
   }
  
  function treeHTML(element, object) {
    object[''type"] = element.nodeName
    var nodeList = element.childNode
    if (nodeList != null) {
      Object["content"] = []
        for (var i = 0; i < nodeList.length; i++) {
            if (nodeList[i].nodeType == 3) {
               object["content"].push(nodeList[i].nodeValue)
            } else {
              object["content"].push({})
                treeHTML(nodeList[i], object["content"][object["content"].length - 1)
            }
        }
    }
  }
   if (element.attributes != null) {
     if (element.attributes.length) {
         object["attributes"] = {}
        for (var i = 0; i < element.attributes.length; i++) {
            object["attributes"][element.attributes[i].nodeName] = element.attributes[i].nodeValue
        }
      }
   }
   treeHTML(element, treeObject);
    return (json) ? JSON.stringify(treeObject) : treeObject;
}

---
