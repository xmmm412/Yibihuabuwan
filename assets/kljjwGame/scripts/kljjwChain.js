var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {chainLength: 10, beadPrefab: cc.Prefab, pothook: cc.Node, _beadInterval: 20},
    onLoad: function onLoad() {
        (this.RigidBody = this.node.getComponent(cc.RigidBody)),
            (this.pothookRope = this.pothook.getComponent(cc.RopeJoint)),
            (this.pothookRevolute = this.pothook.getComponent(cc.RevoluteJoint));
    },
    start: function start() {
        this.addBeadPrefab();
    },
    addBeadPrefab: function addBeadPrefab() {
        this.beadNodes = [];
        for (var e = 0; e < this.chainLength; e++) {
            var t = cc.instantiate(this.beadPrefab);
            this.node.addChild(t),
                (t.x = 0),
                (t.y = -t.height / 2 - e * t.height - this._beadInterval * e),
                (this.beadNodes[e] = t);
        }
        this.itemAddRevoluteJoint(this.beadNodes[0], this.RigidBody, !1, cc.v2(0, 0));
        for (var n = this.beadNodes.length - 1; n > 0; n--) {
            var i = this.beadNodes[n],
                o = this.beadNodes[n - 1].getComponent(cc.RigidBody);
            this.itemAddRevoluteJoint(i, o),
                this.itemAddRopeJoint(i, o),
                this.itemAddRopeJoint(i, o),
                this.itemAddRopeJoint(i, o);
        }
        var a = this.beadNodes[this.chainLength - 1];
        this.pothook.y = a.y - a.height;
        var s = this.beadNodes[0].height * this.chainLength;
        (this.pothookRope.maxLength = s), this.pothookRope.apply();
        var c = a.getComponent(cc.RigidBody);
        this.itemAddRevoluteJoint(this.pothook, c, cc.v2(0, 80));
    },
    itemAddRevoluteJoint: function itemAddRevoluteJoint(e, t, n, i) {
        var o = e.addComponent(cc.RevoluteJoint);
        o.connectedBody = t;
        var a = n || cc.v2(0, e.height / 2 - this._beadInterval / 2),
            s = i || cc.v2(0, -this.beadNodes[0].height / 2 - this._beadInterval / 2);
        (o.anchor = a), (o.connectedAnchor = s);
    },
    itemAddRopeJoint: function itemAddRopeJoint(e, t) {
        var n = e.addComponent(cc.RopeJoint);
        (n.connectedBody = t), (n.anchor = cc.v2(0, 0)), (n.connectedAnchor = cc.v2(0, 0)), (n.maxLength = e.height);
    }
});
