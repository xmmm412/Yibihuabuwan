var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, stone: cc.Node, addNum: 0},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.spine = this.man.getChildByName("spine")),
            (this.stoneInitY = this.stone.y);
    },
    judgeGameOver: function judgeGameOver() {
        this.stone.y >= this.stoneInitY + 80 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            (this.spine.y += 30 + this.addNum),
            this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
