var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {hobbyhorseSke: sp.Skeleton},
    onLoad: function onLoad() {
        var e = cc.find("Canvas");
        (this.mSpEffectManager = e.getComponent("kljjwSpEffectManager")), (this._hp = 40), (this._isReduceNum = 0);
    },
    start: function start() {},
    onBeginContact: function onBeginContact(e, t, i) {
        var o = i.node;
        if (o.group == n.PHYSICS_GROUP.BALL && this._hp > 0 && !o.miss) {
            var a = o.getComponent(cc.PhysicsCircleCollider);
            a && ((a.sensor = !0), a.apply(), this.hobbyhorseSke.setAnimation(0, "mumadoudong", !1)),
                (o.miss = !0),
                (this._hp -= 1),
                (this._isReduceNum += 1),
                5 == this._isReduceNum && ((this.node.scale += 0.1), (this._isReduceNum = 0)),
                0 == this._hp
                    ? (this.mSpEffectManager.addEffect(n.SP_EFFECT_NAME.BIG_HobbyhorseEffect, this.node),
                      (this.node.active = !1),
                      (this.node = null))
                    : this.mSpEffectManager.addEffect(n.SP_EFFECT_NAME.SMALL_HobbyhorseEffect, o);
        }
    }
});
