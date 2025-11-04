var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {
        _isAddJoint: !1,
        leftClaw: cc.Node,
        rightClaw: cc.Node,
        needChangeGravity: !0,
        _otherNodeGravity: 1,
        _otherNode: null
    },
    start: function start() {
        this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
            (this.mouseJoint = this.node.getComponent(cc.MouseJoint)),
            (this.mkljjwGameManager = cc.find("Canvas").getComponent("kljjwGameManager"));
    },
    setLvJs: function setLvJs(e) {
        this._lvJs = e;
    },
    setIsCatchStatu: function setIsCatchStatu(e) {
        e
            ? ((this.leftClaw.angle = 15), (this.rightClaw.angle = -15))
            : ((this.leftClaw.angle = 0), (this.rightClaw.angle = 0));
    },
    setOtherNodeGravity: function setOtherNodeGravity(e, t) {
        if (this.needChangeGravity) {
            this._otherNode = e || this._otherNode;
            var n = this._otherNode.getComponent(cc.RigidBody);
            (this.isCatch = t),
                t
                    ? ((this._otherNodeGravity = 0 + n.gravityScale), (n.gravityScale = 1))
                    : (n.gravityScale = this._otherNodeGravity);
        }
    },
    onTouchStart: function onTouchStart() {
        var e = this;
        this.isCatch &&
            (this.setIsCatchStatu(!1),
            this.node.removeComponent(cc.DistanceJoint),
            this.setOtherNodeGravity(null, !1),
            this.mouseJoint && (this.mouseJoint.enabled = !0),
            this._otherNode &&
                "circle" == this._otherNode.group &&
                this._otherNode.getChildByName("point") &&
                !this._otherNode.getChildByName("point").active &&
                (this._otherNode.getChildByName("point").active = !0),
            this._lvJs && this._lvJs.manIsImpending && this._lvJs.manIsImpending(),
            this.scheduleOnce(function () {
                e._isAddJoint = !1;
            }, 1));
    }
});
