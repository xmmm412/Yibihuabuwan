var e = require;
var t = module;
var n = e("kljjwGear"),
    i = cc.Enum({ALL: 0, HALF: 1});
cc.Class({
    extends: n,
    properties: {circleGearType: {type: cc.Enum(i), default: i.ALL}, nodeSpTex: {type: cc.SpriteFrame, default: []}},
    start: function start() {
        this.node.getChildByName("sprite").getComponent(cc.Sprite).spriteFrame = this.nodeSpTex[this.circleGearType];
    }
});
