var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {rigidBody: cc.RigidBody, lineNode: cc.Node, pothook: cc.Node},
    start: function start() {
        this.lineSprite = this.lineNode.getComponent(cc.Sprite);
        var e = this.pothook.x * this.pothook.x + this.pothook.y * this.pothook.y,
            t = Math.sqrt(e) + 10;
        (this.chainMaxLength = t),
            console.log("this.chainMaxLength = = = ", this.chainMaxLength),
            (this.pothookRope = this.pothook.getComponent(cc.RopeJoint)),
            (this.pothookRope.maxLength = this.chainMaxLength),
            this.pothookRope.apply();
    },
    update: function update() {
        var e = 0;
        this.rigidBody.angularVelocity;
        var t = Math.abs(this.rigidBody.angularVelocity);
        if (t >= 100 && 0 != this.pothookRope.maxLength) {
            var n = this.pothookRope.maxLength - 4;
            (n = n < 0 ? 0 : n), (this.pothookRope.maxLength = n), this.pothookRope.apply(), (e = 3);
        } else
            t < 100 &&
                this.pothookRope.maxLength != this.chainMaxLength &&
                ((this.pothookRope.maxLength = this.chainMaxLength), this.pothookRope.apply());
        var i = this.pothook.x * this.pothook.x + this.pothook.y * this.pothook.y,
            o = (Math.sqrt(i) + 10) / this.lineNode.height;
        (o = o > 1 ? 1 : o), (this.lineSprite.fillRange = -o);
        var a = Math.atan2(this.pothook.y, this.pothook.x) / 0.017453292;
        this.lineNode.angle = a + 90 + e;
    }
});
