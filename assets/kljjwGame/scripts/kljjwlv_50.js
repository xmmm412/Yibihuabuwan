var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, coinNodes: cc.Node},
    start: function start() {
        this.mMan = this.man.getComponent("kljjwMan");
    },
    judgeGameOver: function judgeGameOver() {
        0 == this.coinNodes.childrenCount &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
