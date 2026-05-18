---
id: "fe-1465"
title: "border-radius:50%和border-radius:100%有什么区别？"
issue_number: 1465
issue_url: "https://github.com/haizlin/fe-interview/issues/1465"
labels: ["css"]
created_at: "2019-10-31T20:38:09Z"
direction: "frontend"
category: "css"
---

# border-radius:50%和border-radius:100%有什么区别？

## 题目原文（来自 Issue #1465）

第199天 border-radius:50%和border-radius:100%有什么区别？
作者：cxwht

## 社区答案（3 条评论）

### 答案 1（@zhazhapeng，8 👍）

这个实际上可以仔细区分一下，楼上的两个图具体来说应该是 border-top-left-radius 的50%和100%的区别，
![T%26I$08QVJAXXGVE4F857](https://user-images.githubusercontent.com/46098768/68001269-5c97df00-fc9e-11e9-959c-3f5d626de3e2.png)
![@QLLERIPZHS}DR19CHG 1KK](https://user-images.githubusercontent.com/46098768/68001281-6d485500-fc9e-11e9-9056-84817651573c.png)
假如我们直接设置border-radius: 100%;  或者为50%
![V6PXI (RD_WN%@ KV)PF 92](https://user-images.githubusercontent.com/46098768/68001322-949f2200-fc9e-11e9-9358-d5e634b22806.png)
![O@} PC)LR{ A((RO8N}G~0G](https://user-images.githubusercontent.com/46098768/68001330-9832a900-fc9e-11e9-9fae-82bae49cd7f1.png)
我们会发现这两个图实际上没有区别（长方形也一样），所以我们需要了解一下border-radius值真正的含义，
它的值如果是百分比的话，就相当于盒子的宽度和高度的百分比，所以border-radius为50%时，对应的是边长的一半，所以正方形会显示圆形，当我们再增加至100%这个过程中他的显示结果都不会改变，这是因为W3c有对于’曲线重合‘这样的规范，当两个邻角的 半径和超出了总边长，浏览器会重新计算保证不会重合，所以建议使用border-radius:50%来避免浏览器进行不必要的计算


---

### 答案 2（@vkboo，1 👍）

上面都说了，这里附一个[说明](https://zhuanlan.zhihu.com/p/20128284)

---

### 答案 3（@wheatup，0 👍）

<img width="481" alt="Screen Shot 2019-11-01 at 11 04 06" src="https://user-images.githubusercontent.com/6663691/67997414-5f430600-fc97-11e9-8615-9a9e52cf0747.png">


---
