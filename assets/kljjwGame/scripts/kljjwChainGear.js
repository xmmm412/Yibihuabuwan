var e = require;
var t = module;
var n = e("kljjwGear");
cc.Class({
    extends: n,
    editor: {},
    properties: {
        rigidBody: cc.RigidBody,
        blackCircleRigidBody: cc.RigidBody,
        pothook: cc.Node,
        lineNode: cc.Node,
        initAddRotationNum: 0
    },
    start: function start() {
        (this.blackCircleRigidBody.angularVelocity = this.rigidBody.angularVelocity),
            (this.pothookRope = this.pothook.getComponent(cc.RopeJoint)),
            (this.nodeWorldSpace = this.node.convertToWorldSpaceAR(cc.v2(0, 0))),
            (this.lineSprite = this.lineNode.getComponent(cc.Sprite));
        var e = this.pothook.x * this.pothook.x + this.pothook.y * this.pothook.y,
            t = Math.sqrt(e) + 10;
        (this.chainMaxLength = t), (this.pothookRope.maxLength = this.chainMaxLength), this.pothookRope.apply();
    },
    update: function update() {
        var e = 0;
        if (0 != this.nowSpeed && 0 != this.pothookRope.maxLength) {
            var t = this.pothookRope.maxLength - 4;
            (t = t < 0 ? 0 : t),
                (this.pothookRope.maxLength = t),
                this.pothookRope.apply(),
                (e = 3 + this.initAddRotationNum);
        } else
            0 == this.nowSpeed &&
                this.pothookRope.maxLength != this.chainMaxLength &&
                ((this.pothookRope.maxLength = this.chainMaxLength), this.pothookRope.apply());
        var n = this.pothook.x * this.pothook.x + this.pothook.y * this.pothook.y,
            i = (Math.sqrt(n) + 10) / this.lineNode.height;
        (i = i > 1 ? 1 : i), (this.lineSprite.fillRange = -i);
        var o = Math.atan2(this.pothook.y, this.pothook.x) / 0.017453292;
        this.lineNode.angle = o + 90 + e;
    }
});
