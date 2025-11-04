var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, hobbyhorse: cc.Node, cupGear: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.cupGearJs = this.cupGear.getComponent("kljjwGear"));
    },
    judgeGameOver: function judgeGameOver() {
        (this.hobbyhorse && this.hobbyhorse.active) ||
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.cupGearJs.setCupStatu(!1),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
