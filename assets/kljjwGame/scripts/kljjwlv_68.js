var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, badMan: cc.Node, prison: cc.Node},
    start: function start() {
        var e = this;
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.beginJudge = !1),
            this.scheduleOnce(function () {
                e.beginJudge = !0;
            }, 0.5);
    },
    judgeGameOver: function judgeGameOver() {
        var e = this.prison.y - this.badMan.y;
        Math.abs(e < 100) &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        !this.mkljjwGameManager._gameIsOver && this.beginJudge && this.judgeGameOver();
    }
});
