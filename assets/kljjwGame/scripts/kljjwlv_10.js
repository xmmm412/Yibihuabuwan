var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {badMan: cc.Node, man: cc.Node, cap: cc.Node, claw: cc.Node},
    start: function start() {
        (this.mBadMan = this.badMan.getComponent("kljjwMan")),
            (this.mMan = this.man.getComponent("kljjwMan")),
            this.claw && this.claw.getComponent("kljjwClaw").setLvJs(this);
    },
    manIsImpending: function manIsImpending() {
        this.mMan._nowManStatu == i.MAN_STATU.DIED
            ? this.mMan.setNowManAnimate(i.MAN_ANIMATION.SWDIAOLUO)
            : this.mMan.setNowManAnimate(i.MAN_ANIMATION.ZCDIAOLUO);
    },
    judgeGameOver: function judgeGameOver() {
        this.mMan._nowManStatu == i.MAN_STATU.DIED
            ? ((this.mkljjwGameManager._gameIsOver = !0), console.log("游戏失败,重新开始"), this.isGameOver(!1))
            : this.mMan._isInFloor &&
              (console.log("游戏胜利"),
              (this.mkljjwGameManager._gameIsOver = !0),
              this.cap && (this.cap.active = !1),
              this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
              this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
