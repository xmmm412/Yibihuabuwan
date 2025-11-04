var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, prison: cc.Node, badMan: cc.Node, badManCap: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.mBadMan = this.badMan.getComponent("kljjwMan")),
            (this.prisonInitPos = this.prison.position);
    },
    judgeGameOver: function judgeGameOver() {
        this.prison.y >= this.prisonInitPos.y + 200 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.mBadMan._nowManStatu == n.MAN_STATU.DIED
                ? (this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN), this.isGameOver(!0))
                : (console.log("游戏失败"),
                  this.badManCap && (this.badManCap.active = !1),
                  this.doingShootOffTask(this.man, this.badMan)));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
