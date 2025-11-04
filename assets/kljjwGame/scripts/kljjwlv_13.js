var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, ston: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")), (this.spine = this.man.getChildByName("spine"));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver ||
            (null != this.ston && this.ston.active) ||
            ((this.mkljjwGameManager._gameIsOver = !0),
            (this.spine.y += 20),
            this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    }
});
