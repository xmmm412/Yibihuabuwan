var e = require;
var t = module;
var o = {ACTION_NONE: 0, ACTION_POP_UP: 1, ACTION_SCALE_Y: 2, ACTION_SCALE: 3};
cc.Class({
    extends: cc.Component,
    properties: {
        actionNode: {type: cc.Node, default: null, visible: !0, displayName: "Action Node", tooltip: "Action Node"},
        actionType: {
            type: cc.Enum(o),
            default: o.ACTION_NONE,
            visible: !0,
            displayName: "Default Action",
            tooltip: "Default Action"
        }
    },
    onLoad: function onLoad() {
        switch (this.actionType) {
            case o.ACTION_NONE:
                break;
            case o.ACTION_POP_UP:
                this.actionNode.scale = 0;
                break;
            case o.ACTION_SCALE_Y:
                this.actionNode.scaleY = 0;
                break;
            case o.ACTION_SCALE:
                this.actionNode.scale = 0;
        }
    },
    start: function start() {},
    update: function update() {},
    lateUpdate: function lateUpdate() {},
    onDestroy: function onDestroy() {},
    onEnable: function onEnable() {
        var e = null;
        switch (this.actionType) {
            case o.ACTION_NONE:
                break;
            case o.ACTION_POP_UP:
                e = cc.sequence(cc.scaleTo(0.3, 1.1), cc.scaleTo(0.1, 1));
                break;
            case o.ACTION_SCALE_Y:
                e = cc.sequence(cc.scaleTo(0.3, 1, 1.1), cc.scaleTo(0.1, 1, 1));
                break;
            case o.ACTION_SCALE:
                e = cc.sequence(cc.scaleTo(0.3, 1.1), cc.scaleTo(0.1, 1));
        }
        e && this.actionNode.runAction(e);
    },
    onDisable: function onDisable() {}
});
