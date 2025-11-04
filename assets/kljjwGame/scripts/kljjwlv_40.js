var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, bear: cc.Node, prison: cc.Node, cap: cc.Node, claw: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.bearSkeleton = this.bear.getComponent(sp.Skeleton)),
            this.claw && this.claw.getComponent("kljjwClaw").setLvJs(this);
    },
    manIsImpending: function manIsImpending() {
        this.mMan._nowManStatu == i.MAN_STATU.DIED
            ? this.mMan.setNowManAnimate(i.MAN_ANIMATION.SWDIAOLUO)
            : this.mMan.setNowManAnimate(i.MAN_ANIMATION.ZCDIAOLUO);
    },
    judgeGameOver: function judgeGameOver() {
        var e = this;
        if (this.mMan._isInFloor) {
            this.mkljjwGameManager._gameIsOver = !0;
            var t = this.prison.position,
                n = this.bear.position,
                o = (n.x - t.x) * (n.x - t.x),
                a = (n.y - t.y) * (n.y - t.y);
            if (Math.sqrt(o + a) < 200)
                this.cap && (this.cap.active = !1),
                    this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
                    this.isGameOver(!0);
            else {
                console.log("游戏失败"), this.mMan.setNowManAnimate(i.MAN_ANIMATION.HAIPA);
                var s = this.man.x - this.bear.x - this.bear.width / 2;
                this.bear.runAction(
                    cc.sequence(
                        cc.delayTime(0.3),
                        cc.callFunc(function () {
                            e.bearSkeleton.setAnimation(0, "pao", !0);
                        }),
                        cc.moveBy(0.3, cc.v2(s, 0)),
                        cc.callFunc(function () {
                            e.bearSkeleton.setAnimation(0, "gonhji", !1);
                        }),
                        cc.delayTime(0.5),
                        cc.callFunc(function () {
                            e.mMan.manDied(i.MAN_ANIMATION.GJGOUXIONG);
                        }),
                        cc.delayTime(0.5),
                        cc.callFunc(function () {
                            e.isGameOver(!1);
                        })
                    )
                );
            }
        }
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
