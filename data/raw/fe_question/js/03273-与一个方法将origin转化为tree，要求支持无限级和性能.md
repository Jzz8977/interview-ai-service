---
id: "fe-3273"
title: "与一个方法将origin转化为tree，要求支持无限级和性能"
issue_number: 3273
issue_url: "https://github.com/haizlin/fe-interview/issues/3273"
labels: ["js"]
created_at: "2020-12-05T20:39:40Z"
direction: "frontend"
category: "js"
---

# 与一个方法将origin转化为tree，要求支持无限级和性能

## 题目原文（来自 Issue #3273）

第600天 与一个方法将origin转化为tree，要求支持无限级和性能
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)
```
const origin = {
  "a.b.c": "abc",
  "a.d.f.g": "adfg",
  "a.z": "az",
  "test": "test"
}

// 树结构对象
const tree = {
	a: {
		b: {
			c: "abc"
		},
		d: {
			f: {
				g:"adfg"
			}
		},
		z: "az"
	},
	"test": "test"
}

```

## 社区答案（6 条评论）

### 答案 1（@lvhaoyu，0 👍）

```js
const originToTree = (origin) => {
    let tree = {}
    for (let key in origin) {
        if (key.includes('.')) {
            let keys = key.split('.')
            keys.reduce((pre, cur, index) => {
                if (index === keys.length - 1) {
                    pre[cur] = origin[key]
                } else {
                    if (pre[cur]) {
                        pre = pre[cur]
                    } else {
                        pre[cur] = {}
                        pre = pre[cur]
                    }

                }
                return pre
            }, tree)
        } else {
            tree[key] = origin[key]
        }
    }
    return tree
}
```

---

### 答案 2（@TendernessCJS，0 👍）

```javascript
const origin2Tree = origin => {
    const result = {};
    Object.entries(origin).forEach(([key, value]) => {
       const deep = key.split('.');
        deep.reduce((t, c, i) => {
            if(!t[c]) t[c] = {};
            if(i === deep.length -1) t[c] = value;
            return t[c];
        }, result)
    })
    return result;
}
```

---

### 答案 3（@yiqingfeng，0 👍）

```javascript
function transformTree(obj) {
        function setValue(target, rules, data) {
	    if (rules.length === 1) {
	        target[rules[0]] = data;
		return;
	    }
	    let key = rules.shift();
	    if (!target[key]) {
	        target[key] = {};
	    }
	    setValue(target[key], rules, data);
	}
	let tree = {};
	Object.keys(obj).forEach(key => {
	    let rules = key.split('.');
	    setValue(tree, rules, obj[key]);
	})
	return tree;
}
```

---

### 答案 4（@NoBey，0 👍）

```js
const setKey = (obj, [k, ...ks], v) => ks.length  
                   ? ({...obj, [k]: setKey(obj[k] || {}, ks, v) }) 
                   : ({...obj, [k]: v})


function originToTree(origin){
  return Object
    .entries(origin)
    .reduce((obj, [k, v]) => setKey(obj, k.split('.'), v), {})
}

originToTree(origin)
```

---

### 答案 5（@TendernessCJS，0 👍）

@NoBey

> ```js
> const setKey = (obj, [k, ...ks], v) => ks.length  
>                    ? (setKey(obj[k] || (obj[k] = {}), ks, v) && obj) 
>                    : (obj[k] = v) && obj
> 
> function originToTree(origin){
>   return Object
>     .entries(origin)
>     .reduce((obj, [k, v]) => setKey(obj, k.split('.'), v), {})
> }
> 
> originToTree(origin)
> ```

```js
// return 0
originToTree({'a.b.c':0,'test':test});
```

---

### 答案 6（@NoBey，0 👍）

@TendernessCJS
```js
const setKey = (obj, [k, ...ks], v) => ks.length  
                   ? ({...obj, [k]: setKey(obj[k] || {}, ks, v) }) 
                   : ({...obj, [k]: v})
```

fix


---
