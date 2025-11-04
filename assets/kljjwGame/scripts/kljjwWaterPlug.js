var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {waterNode: cc.Node, _isMoved: !1},
    start: function start() {
        (this.mSpEffectManager = cc.find("Canvas").getComponent("kljjwSpEffectManager")),
            (this.waterNodeBoxCollider = this.waterNode.getComponent(cc.PhysicsBoxCollider)),
            (this.rigidBody = this.node.getComponent(cc.RigidBody));
    },
    waterReduce: function waterReduce() {
        (this.waterNode.height -= 2),
            (this.waterNodeBoxCollider.size.height = this.waterNode.height),
            this.waterNodeBoxCollider.apply();
    },
    onBeginContact: function onBeginContact(e, t, i) {
        if (i.node.group == n.PHYSICS_GROUP.CLAW && !this._isMoved) {
            this.plugInitWorldPos = this.node.convertToWorldSpaceAR(cc.v2(0, 0));
            var o = this.node.getChildByName("bottom");
            this.mSpEffectManager.addEffect(n.SP_EFFECT_NAME.VORTEX, o), (this._isMoved = !0);
        }
    },
    update: function update() {
        if (this._isMoved) {
            this.rigidBody &&
                this.rigidBody.type == cc.RigidBodyType.Static &&
                (this.rigidBody.type = cc.RigidBodyType.Dynamic);
            var e = this.waterNode.getChildByName("top").convertToWorldSpaceAR(cc.v2(0, 0)),
                t = this.plugInitWorldPos;
            if (e.y > t.y - this.node.height / 2) {
                var n = this.waterNode.height - 2;
                (n = n > 0 ? n : 0) > 0 &&
                    ((this.waterNode.height = n),
                    (this.waterNodeBoxCollider.size.height = n),
                    this.waterNodeBoxCollider.apply());
            }
        }
    }
});
