var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwLvParent");
cc.Class({
    extends: i,
    properties: {stone: cc.Node, man: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.spine = this.man.getChildByName("spine")),
            this.getStonWithManDis();
    },
    getStonWithManDis: function getStonWithManDis() {
        var e = this.stone.position,
            t = this.man.position,
            n = (e.x - t.x) * (e.x - t.x),
            i = (e.y - t.y) * (e.y - t.y),
            o = Math.sqrt(n + i);
        return this.initDis || (this.initDis = o), o;
    },
    judgeGameOver: function judgeGameOver() {
        var e = this.getStonWithManDis();
        this.initDis &&
            e >= this.initDis + 200 &&
            ((this.mkljjwGameManager._gameIsOver = !0),
            (this.spine.y += 30),
            this.mMan.setNowManAnimate(n.MAN_ANIMATION.KAIXIN),
            this.isGameOver(!0));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver ||
            (this.mMan._nowManStatu == n.MAN_STATU.DIED
                ? ((this.mkljjwGameManager._gameIsOver = !0), (this.spine.y += 20), this.isGameOver(!1))
                : this.judgeGameOver());
    }
});
