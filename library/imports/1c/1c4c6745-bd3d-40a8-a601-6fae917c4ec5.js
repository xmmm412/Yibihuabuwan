"use strict";
cc._RF.push(module, '1c4c6dFvT1AqKYBb66RfE7F', 'kljjwlv_22');
// kljjwGame/scripts/kljjwlv_22.js

"use strict";

var e = require;
var t = module;
var n = e("kljjwLvParent"),
  i = e("kljjwGameConfig");
cc.Class({
  "extends": n,
  properties: {
    man: cc.Node,
    stons: cc.Node,
    cupGear: cc.Node
  },
  start: function start() {
    this.mMan = this.man.getComponent("kljjwMan"), this.cupGearJs = this.cupGear.getComponent("kljjwGear"), this.spine = this.man.getChildByName("spine");
  },
  judgeGameOver: function judgeGameOver() {
    0 == this.stons.childrenCount && (this.mkljjwGameManager._gameIsOver = !0, this.cupGearJs.setCupStatu(!1), this.spine.y += 60, this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN), this.isGameOver(!0));
  },
  update: function update() {
    this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
  }
});

cc._RF.pop();