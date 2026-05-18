---
id: "fe-1690"
title: "如何将图片画到canvas上？都有哪些方法？"
issue_number: 1690
issue_url: "https://github.com/haizlin/fe-interview/issues/1690"
labels: ["html"]
created_at: "2019-12-24T20:36:59Z"
direction: "frontend"
category: "html"
---

# 如何将图片画到canvas上？都有哪些方法？

## 题目原文（来自 Issue #1690）

第253天 如何将图片画到canvas上？都有哪些方法？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（7 条评论）

### 答案 1（@ThunderLeefocus，1 👍）

第一种，就是在画布的坐标上，直接将图片画到上面去，此时

假如图片大小超出了画布，图片也不缩放
<script type="text/javascript">
			
		window.onload = function(){
			var mycanvas = document.getElementById('mycanvas')
			var ctx = mycanvas.getContext('2d')
 
			// 内存中先加载，然后当内存加载完毕时，再把内存中的数据填充到我们的 dom元素中，这样能够快速的去
			// 反应
			var img = new Image();
			img.onload = function(){
				alert('加载完毕')
				
				// 将图片画到canvas上面上去！
				ctx.drawImage(img,100,100);
 
 
			}
 
			img.src = "1.jpg";
 
 
 
 
		}	
 
	</script>
	
	<canvas id='mycanvas' width="500" height="500"></canvas>
第二种画法！
// 将图片画到canvas上面上去！
				// 从100,100 开始画，然后缩放到200,200
				ctx.drawImage(img,100,100,200,200);
// 将图片画到canvas上面上去！
 // 从100,100 开始画，然后缩放到200,200
 ctx.drawImage(img,593,327,500,500,100,100,300,300);

从图片的593,327 坐标开始截图，截取 500，500 这么大

百度找到的，看了之后大概懂了
原文链接：https://blog.csdn.net/qq_15009739/article/details/82809525


---

### 答案 2（@brady0316，0 👍）

canvas 的drawImage()方法

---

### 答案 3（@DuanHuaRong，0 👍）

看了题目，不会做。百度一哈吧

---

### 答案 4（@NieShiyi，0 👍）

① 在画布上定位图像：context.drawImage(img,x,y)
② 在画布上定位图像，并规定图像的宽度和高度：context.drawImage(img,x,y,width,height)
③ 剪切图像，并在画布上定位被剪切的部分：context.drawImage(img,sx,sy,swidth,sheight,x,y,width,height)

---

### 答案 5（@mater1996，0 👍）

drawImage, putImageData,createPattern,drawWindow

---

### 答案 6（@liwudi，0 👍）

补充一下，canvas绘图，必须保证这个图片已经加载到本地。

---

### 答案 7（@Wyt-GitHub8000，0 👍）

将图片绘制到 Canvas 上，通常有以下两种方式：

使用 Image 对象加载图片
首先需要创建一个 Image 对象，然后设置它的 src 属性，等待图片加载完成后再将它绘制到 Canvas 上。
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const img = new Image();
img.src = 'path/to/image.jpg';
img.onload = function() {
  // 图片加载完成后再将其绘制到 Canvas 上
  ctx.drawImage(img, x, y);
}


使用 Canvas 的 drawImage 方法
Canvas 的 drawImage 方法可以直接从另一个 Canvas、Image 或 Video 对象中复制一部分像素到当前 Canvas 上。
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const img = document.getElementById('myImage');
ctx.drawImage(img, x, y);
其中，img 可以是一个 Image 对象、Canvas 对象或 Video 对象。x 和 y 表示图片在 Canvas 上的绘制位置。

除了以上两种方式，还可以使用 createImageData 方法创建一个 ImageData 对象，然后使用 setPixel 方法来设置每个像素的颜色值，最后再使用 putImageData 方法将其绘制到 Canvas 上。

需要注意的是，在绘制图片前需要等待图片加载完成，否则可能会出现空白或者错误的绘制结果。此外，绘制图片时也可以设置它的宽度和高度，或者裁剪出指定的部分绘制到 Canvas 上。

---
