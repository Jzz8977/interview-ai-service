---
id: "fe-1326"
title: "举例说明你对es6的class的理解"
issue_number: 1326
issue_url: "https://github.com/haizlin/fe-interview/issues/1326"
labels: ["ECMAScript"]
created_at: "2019-10-07T10:34:03Z"
direction: "frontend"
category: "ECMAScript"
---

# 举例说明你对es6的class的理解

## 题目原文（来自 Issue #1326）

举例说明你对es6的class的理解

## 社区答案（2 条评论）

### 答案 1（@bozaigao，0 👍）

class实际上就是封装了构造函数，本质上class类就是一个函数

---

### 答案 2（@Cai-zhiji，0 👍）

class 是一个语法糖，它基于原型继承的基础上提供了更清晰、更直观的类和对象定义方式。

# 类的定义
使用 class 关键字来定义一个类，可以包含构造函数和类方法。例如：
```
class Person {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    console.log(`Hello, my name is ${this.name}.`);
  }
}
```
# 实例化对象
通过 new 关键字和类名，可以实例化一个类，并调用构造函数初始化对象的属性。例如：
```
const person = new Person('Alice');
console.log(person.name); // 输出: Alice
person.sayHello(); // 输出: Hello, my name is Alice.
```

# 继承和派生
使用 extends 关键字可以实现类的继承，派生出一个子类。子类可以继承父类的属性和方法，并可以添加自己的属性和方法。例如：
```
class Student extends Person {
  constructor(name, studentId) {
    super(name);
    this.studentId = studentId;
  }

  study() {
    console.log(`${this.name} is studying.`);
  }
}

const student = new Student('Bob', 12345);
console.log(student.name); // 输出: Bob
console.log(student.studentId); // 输出: 12345
student.sayHello(); // 输出: Hello, my name is Bob.
student.study(); // 输出: Bob is studying.

```

# 静态方法
使用 static 关键字可以定义一个静态方法，静态方法属于类本身，不属于实例对象。例如：
```
class MathUtils {
  static add(a, b) {
    return a + b;
  }
}

console.log(MathUtils.add(2, 3)); // 输出: 5
```

---
