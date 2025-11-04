var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, badMan: cc.Node, waterNode: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.mBadMan = this.badMan.getComponent("kljjwMan"));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver ||
            (this.waterNode.height <= 100 &&
                ((this.mkljjwGameManager._gameIsOver = !0),
                this.mBadMan._nowManStatu == n.MAN_STATU.DIED
                    ? ((this.mkljjwGameManager._gameIsOver = !0),
                      this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
                      this.isGameOver(!0))
                    : this.doingShootOffTask(this.man, this.badMan)));
    }
});
