var duck = {
  duckSinging: function () {
    console.log("嘎嘎嘎");
  },
};

var chicken = {
  duckSinging: function () {
    console.log("嘎嘎嘎");
  },
};

var choir = [];

var joinChoir = function (animal) {
  if (animal && typeof animal.duckSinging === "function") {
    choir.push(animal);
    console.log("加入合唱");
    console.log("合唱已有成员数量：" + choir.length);
  }
};

joinChoir(duck);
joinChoir(chicken);

var makeSound = function (animal) {
  if (animal instanceof Duck) {
    console.log("嘎嘎嘎");
  } else if (animal instanceof Chicken) {
    console.log("咯咯咯");
  }
};
var Duck = function () {};
var Chicken = function () {};
makeSound(new Duck()); // 嘎嘎嘎
makeSound(new Chicken()); // 咯咯咯

var makeSound = function (animal) {
  animal.sound();
};

var Duck = function () {};

Duck.prototype.sound = function () {
  console.log("嘎嘎嘎");
};

var Chicken = function () {};

Chicken.prototype.sound = function () {
  console.log("叽叽叽");
};

makeSound(new Duck());
makeSound(new Chicken());

// 新增动物时，只需要追加简单的代码
var Dog = function () {};
Dog.prototype.sound = function () {
  console.log("汪汪汪");
};
makeSound(new Dog()); // 汪汪汪

function Person(name) {
  this.name = name;
}

Person.prototype.getName = function () {
  return this.name;
};

var objectFactory = function () {
  var obj = new Object();
  Constructor = [].shift.call(arguments);
  obj.__proto__ = Constructor.prototype;
  var ret = Constructor.apply(obj, arguments);
  return typeof ret === "object" ? ret : obj;
};
var a = objectFactory(Person, "gzy");
console.log(a.getName());

原型链继承;
var A = function () {};
A.prototype = { name: "gzy" };

var B = function () {};
B.prototype = new A();

b = new B();
console.log(b.name);

// 原型链路径
// 找不到b.name -> 隐藏属性b.__proto__ 指向B.prototype -> B.prototype = new A()
// -> 在new A()找不到name属性-> A.__proto__ = A.prototype -> A.prototype.name = 'gzy'
最终原型链会被指向Object.prototype = null;

ES6继承;
class Animal {
  constructor(name) {
    this.name = name;
  }
  getName() {
    return this.name;
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name);
  }
  speak() {
    return "woof";
  }
}
var dog = new Dog("Scamp");
console.log(dog.getName() + " says " + dog.speak());

// 原型链继承的缺点在于，当父类存在引用型属性时，该属性会被所有实例共享，
// 因此修改某个实例的该属性，会影响到其他实例。
var A = function () {
  this.myInfo = {
    name: "gzy",
    age: "24",
  };
};

var B = function () {};
B.prototype = new A();

var b1 = new B();
var b2 = new B();
b1.myInfo.age = "30";

console.log(b1.myInfo);
console.log(b2.myInfo);

// this的指向
// 1.作为对象的方法调用
// 2.作为普通函数调用
// 3.构造器调用
// 4.Function.prototype.call或Function.prototype.apply调用

丢失的this;
var obj = {
  myName: "gzy",
  getName: function () {
    return this.myName;
  },
};
// 函数作为对象的属性调用
console.log(obj.getName());

// 普通函数调用模式
var getName2 = obj.getName;
console.log(getName2());

// call apply
// 有时候我们使用 call 或者 apply 的目的不在于指定 this 指向，而是另有用途，比如借用其
// 他对象的方法。那么我们可以传入 null 来代替某个具体的对象
console.log(Math.max.call(null, 1, 2, 3, 4, 5));
console.log(Math.max.apply(null, [1, 2, 3, 4, 5]));
console.log(Math.max(1, 2));

/**
<html> 
 <body> 
 <div>1</div> 
 <div>2</div> 
 <div>3</div> 
 <div>4</div> 
 <div>5</div> 
 <script> 
    var nodes = document.getElementsByTagName( 'div' ); 
    for ( var i = 0, len = nodes.length; i < len; i++ ){ 
      nodes[ i ].onclick = function(){ 
      alert ( i ); 
      } 
    }; 
 </script> 
 </body> 
</html> 
因为 div 节点的onclick 事件是被异步触发的，当事件被触发的时候，for循环早已结束，此时变量 i 的值已经是5 
 **/

var mul = (function () {
  var cache = {};
  return function () {
    var args = Array.prototype.join.call(arguments, ",");
    if (cache[args]) {
      return cache[args];
    }

    var a = 1;
    for (var i = 0, l = arguments.length; i < l; i++) {
      a = a * arguments[i];
    }
    return (cache[args] = a);
  };
})();

console.log(mul(1, 2, 3));
console.log(mul(1, 2, 3));

Function.prototype.before = function (beforefn) {
  var _self = this;
  return function () {
    beforefn.apply(this, arguments);
    return _self.apply(this, arguments);
  };
};

Function.prototype.after = function (afterfn) {
  var _self = this;
  return function () {
    var ret = _self.apply(this, arguments);
    afterfn.apply(this.arguments);
    return ret;
  };
};

var func = function () {
  console.log(2);
};

func = func
  .before(function () {
    console.log(1);
  })
  .after(function () {
    console.log(3);
  });

func();

var cost = (function () {
  var args = [];
  return function () {
    if (arguments.length === 0) {
      var money = 0;
      for (var i = 0, l = args.length; i < l; i++) {
        money += args[i];
      }
      return money;
    } else {
      [].push.apply(args, arguments);
    }
  };
})();
cost(100); // 未真正求值
cost(200); // 未真正求值
cost(300); // 未真正求值
console.log(cost());

// 函数柯里化
// 又称部分求值。一个 currying 的函数首先会接受一些参数，接受了这些参数之后，
// 该函数并不会立即求值，而是继续返回另外一个函数，刚才传入的参数在函数形成的闭包中被保
// 存起来。待到函数被真正需要求值的时候，之前传入的所有参数都会被一次性用于求值。

// 通用柯里化函数
var currying = function (fn) {
  var args = [];
  return function () {
    if (arguments.length === 0) {
      return fn.apply(this, args);
    } else {
      [].push.apply(args, arguments);
      // return arguments.callee;
    }
  };
};

// 业务函数
var cost = (function () {
  var money = 0;
  return function () {
    for (var i = 0, l = arguments.length; i < l; i++) {
      money += arguments[i];
    }
    return money;
  };
})();

var cost = currying(cost); // 转化成 currying 函数
cost(100); // 未真正求值
cost(200); // 未真正求值
cost(300); // 未真正求值
console.log(cost());

(function () {
  Array.prototype.push.call(arguments, 4);
  console.log(arguments);
})(1, 2, 3);

Function.prototype.uncurrying = function () {
  var self = this;
  return function () {
    var obj = Array.prototype.shift.call(arguments);
    return self.apply(obj, arguments);
  };
};

var push = Array.prototype.push.uncurrying();
(function () {
  push(arguments, 4);
  console.log(arguments);
})(1, 2, 3);

for (var i = 0, fn, arr = ["push", "shift", "forEach"]; (fn = arr[i++]); ) {
  Array[fn] = Array.prototype[fn].uncurrying();
}
var obj = {
  length: 3,
  0: 1,
  1: 2,
  2: 3,
};
Array.push(obj, 4);
console.log(obj.length);
