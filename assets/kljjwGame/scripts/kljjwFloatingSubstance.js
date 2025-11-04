var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {water: cc.Node, force: cc.v2(0, 3e4)},
    onLoad: function onLoad() {
        (this.waterTop = this.water.getChildByName("top")), (this.rigid = this.node.getComponent(cc.RigidBody));
    },
    start: function start() {},
    update: function update() {
        var e = this.waterTop.convertToWorldSpaceAR(cc.v2(0, 0)),
            t = this.node.parent.convertToNodeSpaceAR(e);
        this.node.y <= t.y && this.rigid.applyForceToCenter(this.force, !0);
    }
});
