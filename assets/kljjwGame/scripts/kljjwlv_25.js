var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man1: cc.Node, man2: cc.Node, prison_1: cc.Node, prison_2: cc.Node},
    start: function start() {
        (this.mMan1 = this.man1.getComponent("kljjwMan")),
            (this.mMan2 = this.man2.getComponent("kljjwMan")),
            (this.prisonInitPos_1 = this.prison_1.position),
            (this.prisonInitPos_2 = this.prison_2.position),
            (this.spine1 = this.man1.getChildByName("spine")),
            (this.spine2 = this.man2.getChildByName("spine"));
    },
    judgeGameOver: function judgeGameOver() {
        this.prison_1.y >= this.prisonInitPos_1.y + 100 &&
            this.prison_2.y >= this.prisonInitPos_2.y + 100 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            (this.spine1.y += 55),
            (this.spine2.y += 55),
            this.mMan1.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.mMan2.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
