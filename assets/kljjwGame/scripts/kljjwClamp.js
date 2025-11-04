var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {topNode: cc.Node, clawNode: cc.Node, clampNode: cc.Node},
    onLoad: function onLoad() {},
    start: function start() {},
    setTargetArray: function setTargetArray() {},
    getClampNodeLength: function getClampNodeLength() {
        var e = this.topNode.convertToWorldSpaceAR(cc.v2(0, 0)),
            t = this.clawNode.convertToWorldSpaceAR(cc.v2(0, 0)),
            n = (e.x - t.x) * (e.x - t.x),
            i = (e.y - t.y) * (e.y - t.y),
            o = Math.sqrt(n + i) - this.topNode.height / 2 - this.clawNode.height / 2;
        this.clampNode.height != o && (this.clampNode.height = o + 10);
    },
    update: function update() {
        this.getClampNodeLength();
    }
});
