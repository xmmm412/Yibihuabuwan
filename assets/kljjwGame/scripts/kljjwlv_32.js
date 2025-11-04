var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {
        mans: {type: cc.Node, default: []},
        caps: {type: cc.Node, default: []},
        claws: {type: cc.Node, default: []}
    },
    start: function start() {
        this.mMans = [];
        for (var e = 0; e < this.mans.length; e++) {
            this.mMans[e] = this.mans[e].getComponent("kljjwMan");
        }
    },
    manIsImpending: function manIsImpending() {
        for (var e = 0; e < this.mMans.length; e++) {
            var t = this.mMans[e];
            t._nowManStatu == i.MAN_STATU.DIED
                ? t.setNowManAnimate(i.MAN_ANIMATION.SWDIAOLUO)
                : t.setNowManAnimate(i.MAN_ANIMATION.ZCDIAOLUO);
        }
    },
    judgeGameOver: function judgeGameOver() {
        for (var e = 0; e < this.mMans.length; e++) {
            if (!this.mMans[e]._isInFloor) return;
        }
        this.mkljjwGameManager._gameIsOver = !0;
        for (var t = 0; t < this.mMans.length; t++) {
            var n = this.mMans[t];
            (this.caps[t].active = !1), n.setNowManAnimate(i.MAN_ANIMATION.KAIXIN);
        }
        this.isGameOver(!0);
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
