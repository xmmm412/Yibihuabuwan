var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = e("kljjwGameData");
cc.Class({
    extends: cc.Component,
    properties: {
        head: cc.Node,
        body: cc.Node,
        _nowManStatu: n.MAN_STATU.DANGER,
        isBadMan: !1,
        water: cc.Node,
        _isInFloor: !1,
        _readyIsInFloor: !1,
        _inWater: !1
    },
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwGameManager")),
            (this.manSkinSpine = this.node.getComponentInChildren(sp.Skeleton)),
            (this.mHead = this.head ? this.head.getComponent("kljjwManHead") : null),
            (this.mBody = this.body ? this.body.getComponent("kljjwManBody") : null),
            (this.mans = this.node.parent),
            this.setNowManSkin();
    },
    start: function start() {},
    setLvComponent: function setLvComponent(e) {
        this.lvJs = e;
    },
    changeMode: function changeMode() {
        this.manSkinSpine.isAnimationCached()
            ? this.manSkinSpine.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.REALTIME)
            : this.manSkinSpine.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE);
    },
    setNowManSkin: function setNowManSkin() {
        this.isBadMan || this.manSkinSpine.setSkin(n.MAN_SKINS[i.useSkin - 1]);
    },
    setNowManAnimate: function setNowManAnimate(e, t) {
        this.changeMode();
        var i = !0;
        e == n.MAN_ANIMATION.SIWANG
            ? (i = !1)
            : e == n.MAN_ANIMATION.GJGOUXIONG || e == n.MAN_ANIMATION.GJXIONG
            ? (i = !1)
            : e == n.MAN_ANIMATION.GJSHAYU
            ? (i = !1)
            : e == n.MAN_ANIMATION.SHEJI
            ? (i = !1)
            : e == n.MAN_ANIMATION.HUANCHONG
            ? (i = !1)
            : e || this.manSkinSpine.setAnimation(0, null, !1),
            this.manSkinSpine.setAnimation(0, e, i),
            this.setNowManSkin(),
            this.scheduleOnce(function () {
                "function" == typeof t && t();
            }, 0.5);
    },
    setNowManEscape: function setNowManEscape() {
        this._nowManStatu != n.MAN_STATU.DIED &&
            this._nowManStatu != n.MAN_STATU.ESCAPE &&
            (console.log("拯救了一名人质"), (this._nowManStatu = n.MAN_STATU.ESCAPE), this.checkGameOver());
    },
    setNowManDied: function setNowManDied(e) {
        void 0 === e && (e = !0),
            this._nowManStatu == n.MAN_STATU.ESCAPE ||
                this._nowManStatu == n.MAN_STATU.DIED ||
                this.mMainScene._gameIsOver ||
                this.manDied();
    },
    manDied: function manDied(e) {
        void 0 === e && (e = n.MAN_ANIMATION.SIWANG),
            console.log("人质死亡"),
            this.head && this.head.removeFromParent(),
            (this._nowManStatu = n.MAN_STATU.DIED),
            this.setNowManAnimate(e);
    },
    checkGameOver: function checkGameOver() {
        for (var e = 0; e < this.mans.childrenCount; e++) {
            var t = this.mans.children[e];
            if (t != this.node && t.getComponent("kljjwMan")._nowManStatu != n.MAN_STATU.ESCAPE) return !1;
        }
        console.log("通关");
    },
    update: function update() {
        if (this.water || this.node.getChildByName("bubble")) {
            var e = this.water.getChildByName("top").convertToWorldSpaceAR(cc.v2(0, 0)),
                t = this.node.convertToWorldSpaceAR(cc.v2(0, 0)),
                i = this.node.getChildByName("bubble");
            if ((this._nowManStatu == n.MAN_STATU.DIED && i && i.removeFromParent(), e.y > t.y)) {
                if (((this._inWater = !0), !i && this._nowManStatu != n.MAN_STATU.DIED)) {
                    console.log("创建气泡...");
                    var o = new cc.Node();
                    this.node.addChild(o), (o.name = "bubble");
                }
            } else
                (this._inWater = !1),
                    i && (console.log("删除气泡"), this.setNowManAnimate(n.MAN_ANIMATION.HAIPA), i.removeFromParent());
        }
    }
});
