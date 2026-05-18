---
id: "fe-2345"
title: "XML与JSON有什么的区别？"
issue_number: 2345
issue_url: "https://github.com/haizlin/fe-interview/issues/2345"
labels: ["js"]
created_at: "2020-05-07T20:40:48Z"
direction: "frontend"
category: "js"
---

# XML与JSON有什么的区别？

## 题目原文（来自 Issue #2345）

第388天 XML与JSON有什么的区别？

[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@forever-z-133，1 👍）

怎么说呢，理想情况下哈，
xml 可以设 id，用 include 之类的可以直接引用过来，甚至可以约定内容格式。
但 json 不依赖 js 等语言就很难完成了。

好吧，广义上来讲，
json 编译更简单易懂，体积更小，结构不复杂更易于传输。
xml 有约定的标准或格式，属性结构的感觉更强。

_这种结构上的不同感觉可以看看下面体会一下_
```xml
<country>
  <name>中国</name>
  <province>
    <name>湖北</name>
    <citys>
     <city>武汉</city>
    </citys>
  </province>
  <nation>
    <name>汉族</name>
  </nation>
  <nation>
    <name>壮族</name>
  </nation>
</country>
```
```json
{
  "name": "中国",
  "provinces": [
    {
      "name": "湖北",
      "citys": [
        {
          "city": "武汉" 
        }
      ]
    }
  ],
  "nation": [
    {
      "name": "汉族"
    },
    {
      "name": "壮族"
    }
  ]
}
```

---

### 答案 2（@bozaigao，0 👍）

xml是可标记扩展语言，JSON(javascript object notation)是基于javascript的一个子集，xml比json具有更清晰的层次结构，但是需要更多的字符进行描述，json比xml更流行。

---

### 答案 3（@d4c-27，0 👍）

Xml(可扩展标记语言):用于传输和存储数据
JSON比XML数据体积小、传递速度快、与JavaScript交互更方便但数据描述较差

---
