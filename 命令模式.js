var setCommand = function (button, command) {
  button.onclick = function () {
    command.execute()
  };
};
var MenuBar = {
  refresh: function () {
    console.log("刷新菜单界面");
  },
};
var RefreshMenuBarCommand = function (receiver) {
  return {
    execute: function () {
      receiver.refresh();
    },
  };
};
button1 = document.getElementById("btn");
var refreshMenuBarCommand = RefreshMenuBarCommand(MenuBar);
setCommand(button1, refreshMenuBarCommand);

var ball = document.getElementById("ball");
var pos = document.getElementById("pos");
var moveBtn = document.getElementById("moveBtn");
var cancelBtn = document.getElementById("cancelBtn");
var MoveCommand = function (receiver, pos) {
  this.receiver = receiver;
  this.pos = pos;
  this.oldPos = null;
};
MoveCommand.prototype.execute = function () {
  this.receiver.start("left", this.pos, 1000, "strongEaseOut");
  this.oldPos =
    this.receiver.dom.getBoundingClientRect()[this.receiver.propertyName];
  // 记录小球开始移动前的位置
};
MoveCommand.prototype.undo = function () {
  this.receiver.start("left", this.oldPos, 1000, "strongEaseOut");
  // 回到小球移动前记录的位置
};
var moveCommand;
moveBtn.onclick = function () {
  var animate = new Animate(ball);
  moveCommand = new MoveCommand(animate, pos.value);
  moveCommand.execute();
};
cancelBtn.onclick = function () {
  moveCommand.undo(); // 撤销命令
};

// 宏命令
var closeDoorCommand = {
  execute: function () {
    console.log("关门");
  },
};
var openPcCommand = {
  execute: function () {
    console.log("开电脑");
  },
};
var openQQCommand = {
  execute: function () {
    console.log("登录 QQ");
  },
};

var MacroCommand = function () {
  return {
    commandsList: [],
    add: function (command) {
      this.commandsList.push(command);
    },
    execute: function () {
      for (var i = 0, command; (command = this.commandsList[i++]); ) {
        command.execute();
      }
    },
  };
};

// 命令数组
const commandList = [closeDoorCommand, openPcCommand, openQQCommand];

var macroCommand = MacroCommand();
commandList.forEach((item) => {
  macroCommand.add(item);
});
macroCommand.execute();
