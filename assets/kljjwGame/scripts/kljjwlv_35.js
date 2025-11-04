var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {box: cc.Node, man: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.spine = this.man.getChildByName("spine"));
    },
    judgeGameOver: function judgeGameOver() {
        var e = this;
        this.box.active ||
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.scheduleOnce(function () {
                e.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN), e.isGameOver(!0), console.log("游戏结束");
            }, 0.3));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver ||
            (this.mMan._nowManStatu == i.MAN_STATU.DIED
                ? ((this.mkljjwGameManager._gameIsOver = !0),
                  (this.spine.y += 20),
                  console.log("游戏失败,重新开始"),
                  this.isGameOver(!1))
                : this.judgeGameOver());
    }
});
