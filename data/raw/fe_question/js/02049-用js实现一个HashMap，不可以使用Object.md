---
id: "fe-2049"
title: "用js实现一个HashMap，不可以使用Object"
issue_number: 2049
issue_url: "https://github.com/haizlin/fe-interview/issues/2049"
labels: ["js"]
created_at: "2020-03-12T20:39:27Z"
direction: "frontend"
category: "js"
---

# 用js实现一个HashMap，不可以使用Object

## 题目原文（来自 Issue #2049）

第332天 用js实现一个HashMap，不可以使用Object
作者：Indomi
[我也要出题](http://web.haizlin.cn/interview/)
例如：用this.map = {}去存储键值对

## 社区答案（3 条评论）

### 答案 1（@wheatup，0 👍）

Js已经有[`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)和 [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)了。

实现方法大致是用两个数组，一个存key，一个存value，然后取值时从key数组去索引，然后根据索引取value数组的值。

---

### 答案 2（@lincimy，0 👍）

实现思路：用两个数组来分别存放key，value，索引对应；取值时从key数组中匹配找到key，对应索引的value数组中取值。
代码实现：
```
function HashMap() {
        this.keyArr = [];
        this.valueArr = [];
      }
      HashMap.prototype = {
        put: function(key, value) {
          // 向Map中增加元素（key, value)
          var len = this.keyArr.length;
          this.keyArr[len] = key;
          this.valueArr[len] = value;
        },
        get: function(key) {
          //获取指定Key的元素值Value，失败返回Null
          var idx = this.keyArr.indexOf(key);
          if( idx != -1){
            return this.valueArr[idx];
          }
          return null;
        },
        remove: function(key) {
          // 删除指定Key的元素，成功返回True，失败返回False
          var idx = this.keyArr.indexOf(key);
          if(idx != -1){
            this.keyArr.splice(idx, 1);
            this.valueArr.splice(idx, 1);
            return true;
          }
          return false;
        },
        removeAll: function() {
          //清空HashMap所有元素
          this.keyArr = [];
          this.valueArr = [];
        },
        keySet: function() {
          //获取Map中所有KEY的数组（Array）
          return this.keyArr;
        }
      };
      HashMap.prototype.constructor = HashMap;
```

---

### 答案 3（@longhui520，0 👍）

 - 利用双数组来实现，一个存key 一个存值（这样实现，仅仅是普通的map，不是正常的hashMap)
 - [双数组参考实现](https://github.com/haizlin/fe-interview/issues/2049#issuecomment-598567885)
 - [HashMap实现](https://github.com/longhui520/javascript-algorithms/blob/master/src/data-structures/hash-table/HashTable.js)

---
