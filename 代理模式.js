// var Flower = function () {};
// var xiaoming = {
//   sendFlower: function (target) {
//     var flower = new Flower();
//     target.receiveFlower(flower);
//   },
// };
// var A = {
//   receiveFlower: function (flower) {
//     console.log("收到花 " + flower);
//   },
// };
// xiaoming.sendFlower(A);
// // 简单但无用的代理
// var Flower = function () {};
// var xiaoming = {
//   sendFlower: function (target) {
//     var flower = new Flower();
//     target.receiveFlower(flower);
//   },
// };
// var B = {
//   receiveFlower: function (flower) {
//     A.receiveFlower(flower);
//   },
// };
// var A = {
//   receiveFlower: function (flower) {
//     console.log("收到花 " + flower);
//   },
// };
// xiaoming.sendFlower(B);

// // 有条件的代理
// var Flower = function () {};
// var xiaoming = {
//   sendFlower: function (target) {
//     var flower = new Flower();
//     target.receiveFlower(flower);
//   },
// };
// var B = {
//   receiveFlower: function (flower) {
//     A.listenGoodMood(function () {
//       // 监听 A 的好心情
//       A.receiveFlower(flower);
//     });
//   },
// };
// var A = {
//   receiveFlower: function (flower) {
//     console.log("收到花 " + flower);
//   },
//   listenGoodMood: function (fn) {
//     setTimeout(function () {
//       // 假设 10 秒之后 A 的心情变好
//       fn();
//     }, 10000);
//   },
// };
// xiaoming.sendFlower(B);

// var mult = function () {
//   console.log("开始计算乘积");
//   var a = 1;
//   for (var i = 0, l = arguments.length; i < l; i++) {
//     a = a * arguments[i];
//   }
//   return a;
// };
// mult(2, 3); // 输出：6
// mult(2, 3, 4); // 输出：24

// var proxyMult = (function () {
//   var cache = {};
//   return function () {
//     var args = Array.prototype.join.call(arguments, ",");
//     if (args in cache) {
//       return cache[args];
//     }
//     return (cache[args] = mult.apply(this, arguments));
//   };
// })();
// proxyMult(1, 2, 3, 4); // 输出：24
// proxyMult(1, 2, 3, 4); // 输出：24

/**************** 计算乘积 *****************/
var mult = function () {
  var a = 1;
  for (var i = 0, l = arguments.length; i < l; i++) {
    a = a * arguments[i];
  }
  return a;
};
/**************** 计算加和 *****************/
var plus = function () {
  var a = 0;
  for (var i = 0, l = arguments.length; i < l; i++) {
    a = a + arguments[i];
  }
  return a;
};
/**************** 创建缓存代理的工厂 *****************/
var createProxyFactory = function (fn) {
  var cache = {};
  return function () {
    var args = Array.prototype.join.call(arguments, ",");
    if (args in cache) {
      return cache[args];
    }
    return (cache[args] = fn.apply(this, arguments));
  };
};
var proxyMult = createProxyFactory(mult),
  proxyPlus = createProxyFactory(plus);
console.log(proxyMult(1, 2, 3, 4)); // 输出：24
console.log(proxyMult(1, 2, 3, 4)); // 输出：24
console.log(proxyPlus(1, 2, 3, 4)); // 输出：10
console.log(proxyPlus(1, 2, 3, 4)); // 输出：10
