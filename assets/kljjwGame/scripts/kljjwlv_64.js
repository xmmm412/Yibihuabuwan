var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {
        man: cc.Node,
        badMan: cc.Node,
        bear: cc.Node,
        bearSkeleton: sp.Skeleton,
        capMan: cc.Node,
        capBadMan: cc.Node
    },
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.mBadMan = this.badMan.getComponent("kljjwMan")),
            (this._isBearAttackAnimPlay = !1),
            (this.isSetManAnim = !1),
            (this.isSetBadManAnim = !1);
    },
    bearAttackMan: function bearAttackMan(e, t) {
        var i = this,
            o = 0,
            a = "";
        e == this.badMan
            ? ((this.bear.scaleX = 1),
              (o = this.bear.width / 2),
              (a = n.MAN_ANIMATION.GJXIONG),
              (this.capBadMan.active = !1))
            : ((this.bear.scaleX = -1),
              (o = -this.bear.width / 2),
              (a = n.MAN_ANIMATION.GJGOUXIONG),
              (this.capMan.active = !1));
        var s = e.x - this.bear.x + o;
        (t._nowManStatu = n.MAN_STATU.READYDIED),
            this.bear.runAction(
                cc.sequence(
                    cc.delayTime(0.3),
                    cc.callFunc(function () {
                        i.bearSkeleton.setAnimation(0, "pao", !0);
                    }),
                    cc.moveBy(0.3, cc.v2(s, 0)),
                    cc.callFunc(function () {
                        i.bearSkeleton.setAnimation(0, "gonhji", !1);
                    }),
                    cc.delayTime(0.5),
                    cc.callFunc(function () {
                        t.manDied(a);
                    }),
                    cc.delayTime(0.5),
                    cc.callFunc(function () {
                        (i._isBearAttackAnimPlay = !1), console.log("攻击完毕");
                    })
                )
            );
    },
    judgeGameOver: function judgeGameOver() {
        this._isBearAttackAnimPlay ||
            (this.bear.active &&
                this.mBadMan._isInFloor &&
                this.mBadMan._nowManStatu != n.MAN_STATU.DIED &&
                this.mBadMan._nowManStatu != n.MAN_STATU.READYDIED &&
                ((this._isBearAttackAnimPlay = !0), this.bearAttackMan(this.badMan, this.mBadMan)),
            this.bear.active &&
                this.mMan._isInFloor &&
                this.mMan._nowManStatu != n.MAN_STATU.DIED &&
                this.mMan._nowManStatu != n.MAN_STATU.READYDIED &&
                ((this._isBearAttackAnimPlay = !0), this.bearAttackMan(this.man, this.mMan)),
            this.mBadMan._isInFloor &&
                !this.isSetBadManAnim &&
                ((this.isSetBadManAnim = !0), this.mBadMan.setNowManAnimate(null)),
            this.mMan._isInFloor &&
                !this.isSetManAnim &&
                ((this.isSetManAnim = !0), this.mMan.setNowManAnimate(n.MAN_ANIMATION.HAIPA)),
            this.mMan._nowManStatu == n.MAN_STATU.DIED &&
                ((this.mkljjwGameManager._gameIsOver = !0), (this.capMan.active = !1), this.isGameOver(!1)),
            !this.mMan._isInFloor ||
            this.bear.active ||
            (this.mBadMan._isInFloor && this.mBadMan._nowManStatu != n.MAN_STATU.DIED)
                ? this.mMan._isInFloor &&
                  this.mMan._nowManStatu != n.MAN_STATU.DIED &&
                  !this.bear.active &&
                  this.mBadMan._isInFloor &&
                  this.mBadMan._nowManStatu != n.MAN_STATU.DIED &&
                  ((this.mkljjwGameManager._gameIsOver = !0),
                  (this.capMan.active = !1),
                  this.doingShootOffTask(this.man, this.badMan))
                : ((this.mkljjwGameManager._gameIsOver = !0),
                  this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
                  (this.capMan.active = !1),
                  this.isGameOver(!0)));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
