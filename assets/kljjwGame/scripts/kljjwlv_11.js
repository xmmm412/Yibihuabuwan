var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man1: cc.Node, man2: cc.Node, prison_1: cc.Node, prison_2: cc.Node, addNum: 0, _beginJudge: !1},
    start: function start() {
        var e = this;
        (this.mMan1 = this.man1.getComponent("kljjwMan")),
            (this.mMan2 = this.man2.getComponent("kljjwMan")),
            (this.spine1 = this.man1.getChildByName("spine")),
            (this.spine2 = this.man2.getChildByName("spine")),
            this.scheduleOnce(function () {
                (e._beginJudge = !0),
                    (e.prisonInitPos_1 = e.prison_1.position),
                    (e.prisonInitPos_2 = e.prison_2.position);
            }, 0.5);
    },
    judgeGameOver: function judgeGameOver() {
        this.prison_1.y >= this.prisonInitPos_1.y + 50 &&
            this.prison_2.y >= this.prisonInitPos_2.y + 50 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            this.mMan1.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.mMan2.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            (this.spine1.y += this.addNum),
            (this.spine2.y += this.addNum),
            this.isGameOver(!0));
    },
    update: function update() {
        !this.mkljjwGameManager._gameIsOver && this._beginJudge && this.judgeGameOver();
    }
});
