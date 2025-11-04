var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, badMan: cc.Node, cap: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.mBadMan = this.badMan.getComponent("kljjwMan"));
    },
    judgeGameOver: function judgeGameOver() {
        if (this.mMan._nowManStatu == i.MAN_STATU.DIED)
            return (this.mkljjwGameManager._gameIsOver = !0), console.log("游戏结束, 失败"), void this.isGameOver(!1);
        this.mBadMan._nowManStatu == i.MAN_STATU.DIED &&
            this.mMan._isInFloor &&
            (this.cap && (this.cap.active = !1),
            (this.mkljjwGameManager._gameIsOver = !0),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
