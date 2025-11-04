var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {man: cc.Node, box1: cc.Node, box2: cc.Node, shakePlugNode: cc.Node, claw: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.isClBox2 = !1);
    },
    judgeGameOver: function judgeGameOver() {
        this.mMan._nowManStatu == n.MAN_STATU.DIED
            ? ((this.mkljjwGameManager._gameIsOver = !0), this.isGameOver(!1))
            : (this.box1 && this.box1.active) ||
              ((this.mkljjwGameManager._gameIsOver = !0),
              this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
              this.isGameOver(!0)),
            this.isClBox2 ||
                (this.box2 && this.box2.active) ||
                ((this.isClBox2 = !0),
                (this.claw.isAddSomes = !1),
                (this.claw.getComponent(cc.MouseJoint).enabled = !0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
