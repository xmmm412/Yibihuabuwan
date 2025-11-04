"use strict";
cc._RF.push(module, '18a572MjmNM6LbY+BjiYU+d', 'kljjwlv_15');
// kljjwGame/scripts/kljjwlv_15.js

"use strict";

var e = require;
var t = module;
var n = e("kljjwLvParent"),
  i = e("kljjwGameConfig");
cc.Class({
  "extends": n,
  properties: {
    man: cc.Node,
    boxs: {
      type: cc.Node,
      "default": []
    }
  },
  start: function start() {
    this.mMan = this.man.getComponent("kljjwMan");
  },
  judgeGameOver: function judgeGameOver() {
    if (this.mMan._nowManStatu == i.MAN_STATU.DIED) return this.mkljjwGameManager._gameIsOver = !0, void this.isGameOver(!1);
    for (var e = 0; e < this.boxs.length; e++) {
      var t = this.boxs[e];
      t && t.active || (this.mkljjwGameManager._gameIsOver = !0, this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN), this.isGameOver(!0));
    }
  },
  update: function update() {
    this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
  }
});

cc._RF.pop();