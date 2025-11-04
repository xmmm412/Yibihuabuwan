var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {
        topNode: cc.Node,
        bottomNode: cc.Node,
        spriteNode: cc.Node,
        springSprite: cc.Sprite,
        springTex: {type: cc.SpriteFrame, default: []}
    },
    onLoad: function onLoad() {},
    start: function start() {},
    getDistance: function getDistance() {
        var e = this.topNode.convertToWorldSpaceAR(cc.v2(0, 0)),
            t = this.bottomNode.convertToWorldSpaceAR(cc.v2(0, 0)),
            n = (e.x - t.x) * (e.x - t.x),
            i = (e.y - t.y) * (e.y - t.y);
        return Math.sqrt(n + i);
    },
    update: function update() {
        this.spriteNode.height = this.getDistance();
    }
});
