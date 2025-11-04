var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {cameraWater: cc.Camera, spWaterShow: cc.Sprite},
    onLoad: function onLoad() {
        cc.director.getPhysicsManager().enabled = !0;
        var e = cc.game._renderContext,
            t = new cc.RenderTexture();
        t.initWithSize(this.spWaterShow.node.width, this.spWaterShow.node.height, e.STENCIL_INDEX8);
        var n = new cc.SpriteFrame();
        n.setTexture(t), (this.cameraWater.targetTexture = t), (this.spWaterShow.spriteFrame = n);
    },
    start: function start() {}
});
