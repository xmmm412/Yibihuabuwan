var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {followSp: cc.Node, _followTarget: cc.Node},
    onLoad: function onLoad() {},
    start: function start() {},
    setFollowTarget: function setFollowTarget(e) {
        this._followTarget = e;
    },
    update: function update() {
        (this.node.x = this._followTarget.x + 15),
            (this.node.y = this._followTarget.y - 15),
            (this.node.angle = this._followTarget.angle);
    }
});
