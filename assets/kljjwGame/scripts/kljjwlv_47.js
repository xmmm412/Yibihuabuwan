var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {quan: cc.Node, man: cc.Node, manQuan: cc.Node, manQuan2: cc.Node, manSpray: cc.Node},
    start: function start() {
        this.mMan = this.man.getComponent("kljjwMan");
    },
    judgeGameOver: function judgeGameOver() {
        var e = this.quan,
            t = this.man;
        e.x + e.width / 2 >= t.x - t.width / 2 &&
            ((this.quan.active = !1),
            (this.manQuan.active = !0),
            (this.manQuan2.active = !0),
            (this.manSpray.active = !1),
            (this.mkljjwGameManager._gameIsOver = !0),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.JIUSHENGQUAN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
