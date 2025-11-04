var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {_canAddWeld: !0},
    onLoad: function onLoad() {
        this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
            this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
            this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this),
            (this.mouseJoint = this.node.getComponent(cc.MouseJoint));
    },
    start: function start() {
        this.mMainScene = cc.find("Canvas").getComponent("kljjwGameManager");
    },
    onTouchStart: function onTouchStart() {
        var e = this;
        this.mMainScene.setGearSpeed(!0),
            this.node.getComponent(cc.WeldJoint) &&
                (this.node.removeComponent(cc.WeldJoint),
                this.mouseJoint && (this.mouseJoint.enabled = !0),
                this.scheduleOnce(function () {
                    e._canAddWeld = !0;
                }, 1));
    },
    onTouchEnd: function onTouchEnd() {
        this.mMainScene.setGearSpeed(!1);
    }
});
