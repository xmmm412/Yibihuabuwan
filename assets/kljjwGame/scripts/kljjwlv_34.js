var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, ston: cc.Node, badMan: cc.Node, fire: cc.Node, moreFire: cc.Node, addNum: 0},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.spine = this.man.getChildByName("spine")),
            (this.mBadMan = this.badMan.getComponent("kljjwMan")),
            (this.stonInitPos = this.ston.position);
    },
    judgeGameOver: function judgeGameOver() {
        this.ston.y >= this.stonInitPos.y + 200 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.mBadMan._nowManStatu == n.MAN_STATU.DIED && 0 == this.fire.childrenCount
                ? ((this.spine.y += this.addNum),
                  this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
                  this.isGameOver(!0))
                : this.mBadMan._nowManStatu != n.MAN_STATU.DIED
                ? (console.log("游戏失败"), this.doingShootOffTask(this.man, this.badMan, 60))
                : ((this.moreFire.active = !0),
                  (this.spine.y += this.addNum),
                  this.mMan.setNowManAnimate(n.MAN_ANIMATION.SIWANG),
                  console.log("游戏失败"),
                  this.isGameOver(!1)));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
