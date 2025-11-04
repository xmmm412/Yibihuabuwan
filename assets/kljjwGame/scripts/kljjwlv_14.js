var e = require;
var t = module;
var n = e("kljjwLvParent"),
    i = e("kljjwGameConfig");
cc.Class({
    extends: n,
    properties: {man: cc.Node, ston: cc.Node, badMan: cc.Node},
    start: function start() {
        (this.mMan = this.man.getComponent("kljjwMan")),
            (this.mBadMan = this.badMan.getComponent("kljjwMan")),
            (this.spine = this.man.getChildByName("spine")),
            this.getStonWithManDis();
    },
    getStonWithManDis: function getStonWithManDis() {
        var e = this.ston.position,
            t = this.man.position,
            n = (e.x - t.x) * (e.x - t.x),
            i = (e.y - t.y) * (e.y - t.y),
            o = Math.sqrt(n + i);
        return this.initDis || (this.initDis = o), o;
    },
    judgeGameOver: function judgeGameOver() {
        var e = this.getStonWithManDis();
        this.initDis && (e >= this.initDis + 200 || !this.ston)
            ? ((this.mkljjwGameManager._gameIsOver = !0),
              this.mBadMan._nowManStatu == i.MAN_STATU.DIED
                  ? ((this.spine.y += 50), this.mMan.setNowManAnimate(i.MAN_ANIMATION.KAIXIN), this.isGameOver(!0))
                  : (console.log("游戏结束, 失败"), this.doingShootOffTask(this.man, this.badMan, 50)))
            : this.ston.active ||
              ((this.mkljjwGameManager._gameIsOver = !0),
              console.log("游戏结束, 失败"),
              this.doingShootOffTask(this.man, this.badMan, 50));
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
