---
id: "fe-2602"
title: "请使用js实现vue的diff算法"
issue_number: 2602
issue_url: "https://github.com/haizlin/fe-interview/issues/2602"
labels: ["js"]
created_at: "2020-07-04T20:39:20Z"
direction: "frontend"
category: "js"
---

# 请使用js实现vue的diff算法

## 题目原文（来自 Issue #2602）

第446天 请使用js实现vue的diff算法
作者：longhui520
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@18334581089，0 👍）

参考网上文章. (百度自行搜索: 你不知道的Virtual DOM（二）：Virtual Dom的更新).
个人只是为了更好理解diff
1 找出区别: 找出新的VN 和 旧的VN 的区别
2 返回差异对象: 差异对象用来更新dom


```
    function myDiff(oldVN, newVN) {

      // diff1 是否新建
      if (oldVN === undefined) {
        return {
          type: 'CREATE_NODE',
          VN: newVN
        }
      }

      // diff2 是否删除
      if (newVN === undefined) {
        return {
          type: 'DELETE_NODE'
        }
      }

      // diff3 是否替换
      if (isNeedrePlace(oldVN, newVN)) {
        return {
          type: 'REPLACE_NODE',
          VN: newVN
        }
      }

      // diff4 是否更新
      if (oldVN.tag) {
        const propsDiff = getDiffProps(oldVN.props, newVN.props)
        const childrenDiff = getDiffChildren(oldVN.children, newVN.children)
        if (propsDiff.length > 0 || childrenDiff.length > 0) {
          return {
            type: 'UPDATE_NODE',
            props: propsDiff,
            VN: newVN
          }
        }
      }
    }

    // 判断两个虚拟dom(VN) 是否需要替换
    function isNeedrePlace(oldVN, newVN) {
      return typeof oldVN !== typeof newVDom ||
        (typeof oldVN === 'string' && oldVN !== newVN) ||
        (typeof oldVN === 'number' && oldVN !== newVN) ||
        oldVN.tag !== newVN.tag
    }

    // 返回需要更新的dom属性
    function getDiffProps(oldProps, newProps) {
      const diffProps = []
      const allProps = {
        ...oldProps,
        ...newProps
      }
      for (const key in allProps) {
        const oldVal = oldProps[key]
        const newVal = newProps[key]
        if (newVal) {
          diffProps.push({
            type: 'REMOVE_PROPS',
            key
          })
        } else if (oldVal !== newVal) {
          diffProps.push({
            type: 'UPDATE_PROPS',
            key,
            value: newVal
          })
        }
      }
      return diffProps;
    }

    // 返回需要更新的dom子节点(这里递归调用diff)
    function getDiffChildren (oldChild, newChild) {
      const diffChildren = []
      const childLength = Math.max(oldChild.length, newChild.length)
      childLength.forEach((v, i) => {
        const result = myDiff(oldChild[i], newChild[i])
        if (result) {
          diffChildren.push(result)
        }
      })
      return diffChildren
    }
```

---
