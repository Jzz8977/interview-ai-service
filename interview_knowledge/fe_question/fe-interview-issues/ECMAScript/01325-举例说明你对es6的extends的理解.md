---
id: "fe-1325"
title: "举例说明你对es6的extends的理解"
issue_number: 1325
issue_url: "https://github.com/haizlin/fe-interview/issues/1325"
labels: ["ECMAScript"]
created_at: "2019-10-07T10:33:56Z"
direction: "frontend"
category: "ECMAScript"
---

# 举例说明你对es6的extends的理解

## 题目原文（来自 Issue #1325）

举例说明你对es6的extends的理解

## 社区答案（2 条评论）

### 答案 1（@bozaigao，0 👍）

es6引入的class其实本质上就是一个函数，而extends关键字则是通过原型实现继承，请看以下例子：
```js
 class A {
            constructor() {
                this.a = 1;
                this.b = 2;
            }
        }
        class B extends A {
            constructor() {
                this.c = 3;
                this.d = 4;
            }
        }
```
es6代码经过babel编译后转化为es5的兼容性代码如下：
```js
 "use strict";

        function _inheritsLoose(subClass, superClass) {
            subClass.prototype = Object.create(superClass.prototype);
            subClass.prototype.constructor = subClass;
            subClass.__proto__ = superClass;
        }

        var A = /*#__PURE__*/function () {
            function A() {
                this.a = 1;
                this.b = 2;
            }

            var _proto = A.prototype;

            _proto.print = function print() {
                console.log('print');
            };

            return A;
        }();

        var B = /*#__PURE__*/function (_A) {
            _inheritsLoose(B, _A);

            function B() {
                var _this;

                _this = _A.call(this) || this;
                _this.c = 3;
                _this.d = 4;

                return _this;
            }

            return B;
        }(A);

```

---

### 答案 2（@Cai-zhiji，0 👍）

在 ES6 中，extends 是一个关键字，用于实现类的继承。通过 extends 关键字，可以创建一个子类（派生类），继承并扩展父类（基类）的属性和方法。
```
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    console.log(`${this.name} is eating.`);
  }
}

class Cat extends Animal {
  constructor(name, color) {
    super(name); // 调用父类的构造函数进行初始化
    this.color = color;
  }

  meow() {
    console.log(`${this.name} is meowing.`);
  }
}

const fluffy = new Cat('Fluffy', 'white');
fluffy.eat(); // 输出: Fluffy is eating.
fluffy.meow(); // 输出: Fluffy is meowing.
console.log(fluffy.name); // 输出: Fluffy
console.log(fluffy.color); // 输出: white
```
Animal 类是一个基类，它有一个构造函数和一个 eat 方法。
Cat 类是 Animal 类的子类，通过 extends 关键字继承了 Animal 类的属性和方法。
Cat 类的构造函数中使用 super 关键字调用了父类的构造函数，以初始化继承自父类的属性。
Cat 类还定义了自己的 meow 方法，用于描述猫叫声。
通过 extends 关键字，子类可以继承父类的属性和方法，并且可以在子类中添加自己的属性和方法。子类可以通过 super 关键字调用父类的构造函数和方法，以便在子类中重用父类的逻辑。

继承是面向对象编程中的重要概念，它使得代码可以更好地组织、重用和扩展。ES6 中的 extends 关键字使得 JavaScript 开发者能够更方便地使用继承来构建复杂的类和对象体系。

---
