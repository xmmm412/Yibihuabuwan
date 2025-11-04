var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {_stopDetection: !1},
    onLoad: function onLoad() {
        this.mMan = this.node.parent.getComponent("kljjwMan");
    },
    start: function start() {},
    onBeginContact: function onBeginContact(e, t, i) {
        i.node.group != n.PHYSICS_GROUP.STON ||
            this._stopDetection ||
            ((this._stopDetection = !0), this.mMan.setNowManDied());
    },
    onEndContact: function onEndContact() {},
    onPreSolve: function onPreSolve() {},
    onPostSolve: function onPostSolve() {}
});
