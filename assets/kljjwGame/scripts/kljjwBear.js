var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {},
    start: function start() {},
    onBeginContact: function onBeginContact(e, t, i) {
        i.node.group == n.PHYSICS_GROUP.FIRE && (this.node.active = !1);
    }
});
