var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, seesaw: cc.Node, cupGear: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.maxDistance = 62500),
            (this.cupGearJs = this.cupGear.getComponent("kljjwGear")),
            (this.spine = this.man.getChildByName("spine"));
    },
    judgeGameOver: function judgeGameOver() {
        this.seesaw.angle < -5 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.cupGearJs.setCupStatu(!1),
            (this.spine.y += 35),
            this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
