var e = require;
var t = module;
var n = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    i = e("Core").Core,
    o = cc.Enum({TNT: 1, BALL: 2, FIREBALL: 3});
cc.Class({
    extends: cc.Component,
    properties: {bulletType: {type: cc.Enum(o), default: o.TNT}, impulse: cc.v2(0, 0)},
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwGameManager")),
            (this.createPosNode = this.node.getChildByName("createPos")),
            (this.cupAnim = this.node.getComponent(cc.Animation)),
            this.cupAnim.on("lastframe", this.animLastFrameEvent, this);
        var e = this.createPosNode.convertToWorldSpaceAR(cc.v2(0, 0)),
            t = this.mMainScene.node.convertToNodeSpaceAR(cc.v2(e.x, e.y));
        (this.elemCreatePos = t),
            (this.colorArray = [
                cc.color(255, 0, 0),
                cc.color(0, 255, 0),
                cc.color(0, 0, 255),
                cc.color(0, 255, 255),
                cc.color(255, 0, 255)
            ]);
    },
    start: function start() {},
    animLastFrameEvent: function animLastFrameEvent() {
        for (var e = this, t = 0; t < 2; t++) {
            this.scheduleOnce(function () {
                var t = "";
                i.AudioManager.playLocalEffect(n.COMMON, "audio/cup", !1);
                var a = e.mMainScene.playing.children[0],
                    s = "";
                e.bulletType == o.TNT
                    ? (t = "tnt")
                    : e.bulletType == o.BALL
                    ? ((s = "prefab/"), (t = "ball"))
                    : e.bulletType == o.FIREBALL && ((s = "prefab/"), (t = "fireBall"), (a = a.getChildByName("fire"))),
                    i.ResLoader.load(
                        n.GAME,
                        s + t,
                        function (n) {
                            var i = cc.instantiate(n);
                            if (e.bulletType == o.BALL) {
                                var s = Math.floor(Math.random() * e.colorArray.length);
                                i.color = e.colorArray[s];
                            }
                            i.name = t;
                            var c = e.createPosNode.convertToWorldSpaceAR(cc.v2(0, 0)),
                                r = e.mMainScene.node.convertToNodeSpaceAR(cc.v2(c.x, c.y)),
                                h = null,
                                l = null;
                            if ("tnt" == t) {
                                var d = i.getChildByName("sprite");
                                (l = d), (h = d.getComponent(cc.RigidBody));
                            } else (l = i), (h = i.getComponent(cc.RigidBody));
                            a.addChild(i), (l.x = r.x), (l.y = r.y - 10);
                            var m = e.impulse,
                                p = cc.v2(0, 0);
                            h.applyLinearImpulse(m, p, !0);
                        },
                        cc.Prefab
                    );
            }, 0.2 * t);
        }
    }
});
