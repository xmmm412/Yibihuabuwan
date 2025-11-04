var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, prison: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.prisonInitPos = this.prison.position);
    },
    judgeGameOver: function judgeGameOver() {
        this.prison.y >= this.prisonInitPos.y + 100 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
