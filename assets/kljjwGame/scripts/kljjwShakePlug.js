var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {shakeRigid: cc.RigidBody, shakeAnim: cc.Animation, man: cc.Node},
    onLoad: function onLoad() {
        (this.isConCat = !1), (this.isManBad = !1);
    },
    start: function start() {},
    onBeginContact: function onBeginContact(e, t, i) {
        var o = t.node,
            a = i.node,
            s = a.group,
            c = a.getComponent(cc.RigidBody);
        if (s == n.PHYSICS_GROUP.CLAW && !a.isAddSomes) {
            (a.getComponent(cc.MouseJoint).enabled = !1), (a.isAddSomes = !0);
            var r = o.addComponent(cc.DistanceJoint);
            r.connectedBody = c;
            var h = o.getChildByName("catchPoint");
            r.anchor = cc.v2(h.x, h.y);
            var l = a.getChildByName("catchPoint");
            (r.connectedAnchor = cc.v2(l.x, l.y)), (this.isConCat = !0);
        }
    },
    update: function update() {
        if (
            this.shakeAnim &&
            (this.isConCat &&
                ((this.isConCat = !1), (this.shakeRigid.type = cc.RigidBodyType.Dynamic), this.shakeAnim.stop()),
            !this.isManBad)
        ) {
            var e = this.shakeAnim.node,
                t = (e.x - this.man.x) * (e.x - this.man.x),
                n = (e.y - this.man.y) * (e.y - this.man.y);
            Math.sqrt(t + n) < 200 && ((this.isManBad = !0), this.man.getComponent("kljjwMan").setNowManDied());
        }
    }
});
