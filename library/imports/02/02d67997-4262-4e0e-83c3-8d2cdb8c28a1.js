"use strict";
cc._RF.push(module, '02d67mXQmJODoPDjSzbjCih', 'kljjwlv_49');
// kljjwGame/scripts/kljjwlv_49.js

"use strict";

var e = require;
var t = module;
var n = e("kljjwLvParent"),
  i = e("kljjwGameConfig");
cc.Class({
  "extends": n,
  properties: {
    man: cc.Node,
    waterNode: cc.Node
  },
  start: function start() {
    this.mMan = this.man.getComponent("kljjwMan");
  },
  judgeGameOver: function judgeGameOver() {
    this.waterNode.height <= 100 && (this.mkljjwGameManager._gameIsOver = !0, this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN), this.isGameOver(!0));
  },
  update: function update() {
    this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
  }
});

cc._RF.pop();