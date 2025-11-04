var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, badMan: cc.Node, waterNode: cc.Node, manCap: cc.Node, claw: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), this.claw && this.claw.getComponent("kljjwClaw").setLvJs(this);
    },
    manIsImpending: function manIsImpending() {
        this.mMan._nowManStatu == i.MAN_STATU.DIED
            ? this.mMan.setNowManAnimate(i.MAN_ANIMATION.SWDIAOLUO)
            : this.mMan.setNowManAnimate(i.MAN_ANIMATION.ZCDIAOLUO);
    },
    judgeGameOver: function judgeGameOver() {
        this.waterNode.height < 100
            ? ((this.mkljjwGameManager._gameIsOver = !0),
              this.manCap && (this.manCap.active = !1),
              this.doingShootOffTask(this.man, this.badMan))
            : this.mMan._isInFloor &&
              ((this.mkljjwGameManager._gameIsOver = !0),
              this.manCap && (this.manCap.active = !1),
              this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
              this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
