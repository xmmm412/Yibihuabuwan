var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {isCrosswiseMove: !1},
    onLoad: function onLoad() {
        this.mMainScene = cc.find("Canvas").getComponent("kljjwGameManager");
    },
    start: function start() {
        var e = this;
        (this.lastPos = cc.v2(this.node.x, this.node.y)),
            this.scheduleOnce(function () {
                e.node.getComponent(cc.RigidBody).type = cc.RigidBodyType.Animated;
            }, 0.3);
    },
    judgeGearIsContactLadder: function judgeGearIsContactLadder(e) {
        for (
            var t = e.convertToWorldSpaceAR(cc.v2(0, 0)),
                n = [
                    cc.v2(t.x - e.width / 2, t.y - e.height / 2),
                    cc.v2(t.x - e.width / 2, t.y + e.height / 2),
                    cc.v2(t.x + e.width / 2, t.y - e.height / 2),
                    cc.v2(t.x + e.width / 2, t.y + e.height / 2)
                ],
                i = 0;
            i < this.mMainScene.dynamicGears.length;
            i++
        ) {
            var o = this.mMainScene.dynamicGears[i],
                a = o.getComponent("kljjwGear"),
                s = o.convertToWorldSpaceAR(cc.v2(0, 0)),
                c = o.getComponent(cc.RigidBody);
            if (o && o.active && a && 0 == a.nowSpeed) {
                var r = {position: cc.v2(s.x, s.y), radius: o.width / 2};
                if (cc.Intersection.polygonCircle(n, r)) return void c.applyAngularImpulse(50, !0);
            }
        }
    },
    update: function update() {
        var e = cc.v2(this.node.x, this.node.y);
        (e.x == this.lastPos.x && e.y == this.lastPos.y) || this.judgeGearIsContactLadder(this.node),
            (this.lastPos = cc.v2(this.node.x, this.node.y));
    }
});
