"use strict";
cc._RF.push(module, '26032htjWlDrIvy33HwUwQ+', 'kljjwBox');
// kljjwGame/scripts/kljjwBox.js

"use strict";

var e = require;
var t = module;
var n = cc.Enum({
  GOLD: 1,
  SILVER: 2,
  COPPER: 3
});
cc.Class({
  "extends": cc.Component,
  properties: {
    boxType: {
      type: cc.Enum(n),
      "default": n.GOLD
    }
  },
  onLoad: function onLoad() {
    this.mMainScene = cc.find("Canvas").getComponent("kljjwMainScene");
  },
  start: function start() {},
  addRemoveCoin: function addRemoveCoin() {
    var e = 0;
    this.boxType == n.GOLD ? e = 200 : this.boxType == n.SILVER ? e = 100 : this.boxType == n.COPPER && (e = 50), this.mMainScene.addCoinNum(e), console.log("增加的金币数为: ", e);
  }
});

cc._RF.pop();