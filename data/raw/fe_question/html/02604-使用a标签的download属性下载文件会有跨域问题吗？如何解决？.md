---
id: "fe-2604"
title: "使用a标签的download属性下载文件会有跨域问题吗？如何解决？"
issue_number: 2604
issue_url: "https://github.com/haizlin/fe-interview/issues/2604"
labels: ["html"]
created_at: "2020-07-05T20:36:38Z"
direction: "frontend"
category: "html"
---

# 使用a标签的download属性下载文件会有跨域问题吗？如何解决？

## 题目原文（来自 Issue #2604）

第447天 使用a标签的download属性下载文件会有跨域问题吗？如何解决？
#236
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@daiwanxing，1 👍）

> 最近刚遇到这个问题，后台返回的图片链接，点击按钮批量下载，`a`标签的 `download` 属性只对同源文件有效，
> 所以我们这里先把图片 url 转为 blob 格式，然后再下载
> 
> ```
>   /**
>    ** 将图片 url 转换为 blob 格式
>    ** @param httpUrl: 图片链接，如 https://cdn.aaa.com/bbb.jpg
>    */
>   private async urlToBlob(httpUrl) {
>     const res: Response = await fetch(httpUrl);
>     const blob: Blob = await res.blob();
>     const blobUrl = URL.createObjectURL(blob);
>     return blobUrl;
>   }
> 
>   /**
>    ** 下载图片到本地
>    ** @param blobUrl： blob 格式的图片文件
>    ** @param name: 图片名称
>    */
>   private download(blobUrl, name) {
>     // 创建虚拟a标签
>     const eleLink = document.createElement('a');
>     eleLink.download = name;
>     eleLink.style.display = 'none';
>     eleLink.href = blobUrl;
>     // 触发点击
>     document.body.appendChild(eleLink);
>     eleLink.click();
>     // 然后移除
>     document.body.removeChild(eleLink);
>     URL.revokeObjectURL(blobUrl);
>   }
> ```

如果图片小还好，图片大可能界面短暂“无响应”问题，需要接收图片完毕之后再转成Blob这个时间段可能需要花费一定时间，因此要做一个界面的进度提示

---

### 答案 2（@carrie-xin，0 👍）

最近刚遇到这个问题，后台返回的图片链接，点击按钮批量下载，`a`标签的 `download` 属性只对同源文件有效，
所以我们这里先把图片 url 转为 blob 格式，然后再下载
```
  /**
   ** 将图片 url 转换为 blob 格式
   ** @param httpUrl: 图片链接，如 https://cdn.aaa.com/bbb.jpg
   */
  private async urlToBlob(httpUrl) {
    const res: Response = await fetch(httpUrl);
    const blob: Blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    return blobUrl;
  }

  /**
   ** 下载图片到本地
   ** @param blobUrl： blob 格式的图片文件
   ** @param name: 图片名称
   */
  private download(blobUrl, name) {
    // 创建虚拟a标签
    const eleLink = document.createElement('a');
    eleLink.download = name;
    eleLink.style.display = 'none';
    eleLink.href = blobUrl;
    // 触发点击
    document.body.appendChild(eleLink);
    eleLink.click();
    // 然后移除
    document.body.removeChild(eleLink);
    URL.revokeObjectURL(blobUrl);
  }
```

---
