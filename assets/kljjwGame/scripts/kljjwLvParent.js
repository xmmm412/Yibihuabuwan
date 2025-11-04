var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {},
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwMainScene")),
            (this.mkljjwGameManager = cc.find("Canvas").getComponent("kljjwGameManager"));
    },
    toNextLevel: function toNextLevel(e) {
        var t = this;
        this.scheduleOnce(function () {
            t.mkljjwGameManager.toNextLevel(e);
        }, 2);
    },
    doingShootOffTask: function doingShootOffTask(e, t, i) {
        var o = this;
        void 0 === i && (i = 0);
        var a = e.getComponent("kljjwMan");
        t.getComponent("kljjwMan").setNowManAnimate(n.MAN_ANIMATION.SHEJI),
            (t.getChildByName("gunFire").active = !0),
            this.node.runAction(
                cc.sequence(
                    cc.delayTime(0.5),
                    cc.callFunc(function () {
                        (o.man.y += i), a.setNowManAnimate(n.MAN_ANIMATION.SIWANG);
                    }),
                    cc.delayTime(0.5),
                    cc.callFunc(function () {
                        o.isGameOver(!1);
                    })
                )
            );
    },
    isGameOver: function isGameOver(e) {
        var t = this,
            n = e ? 3 : 1;
        this.scheduleOnce(function () {
            t.mkljjwGameManager.loadGameEndLayer(e);
        }, n);
    }
});
