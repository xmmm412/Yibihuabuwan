var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, cap: cc.Node, claw: cc.Node, addNum: 0, needAddInitSpeed: !1},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.spine = this.man.getChildByName("spine")),
            this.claw && this.claw.getComponent("kljjwClaw").setLvJs(this);
    },
    manIsImpending: function manIsImpending() {
        this.mMan._nowManStatu == i.MAN_STATU.DIED
            ? this.mMan.setNowManAnimate(i.MAN_ANIMATION.SWDIAOLUO)
            : this.mMan.setNowManAnimate(i.MAN_ANIMATION.ZCDIAOLUO);
    },
    update: function update() {
        this.needAddInitSpeed &&
            this.mMainScene._isGameStart &&
            ((this.claw.getComponent(cc.RigidBody).linearVelocity = cc.v2(900, 0)), (this.needAddInitSpeed = !1)),
            this.mkljjwGameManager._gameIsOver ||
                (this.mMan._nowManStatu == i.MAN_STATU.DIED
                    ? ((this.mkljjwGameManager._gameIsOver = !0),
                      (this.spine.y += 20),
                      console.log("游戏失败,重新开始"),
                      this.isGameOver(!1))
                    : this.mMan._isInFloor &&
                      this.mMan._nowManStatu != i.MAN_STATU.READYDIED &&
                      (console.log("游戏胜利"),
                      (this.mkljjwGameManager._gameIsOver = !0),
                      (this.cap.active = !1),
                      (this.spine.y += this.addNum),
                      this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
                      this.isGameOver(!0)));
    }
});
