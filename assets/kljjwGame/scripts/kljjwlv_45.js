var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, drawWater: cc.Node, manBubble: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.mDrawWater = this.drawWater.getComponent("kljjwDrawWater"));
    },
    judgeGameOver: function judgeGameOver() {
        this.mDrawWater._toEnd &&
            (this.manBubble && (this.manBubble.active = !1),
            (this.mkljjwGameManager._gameIsOver = !0),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
