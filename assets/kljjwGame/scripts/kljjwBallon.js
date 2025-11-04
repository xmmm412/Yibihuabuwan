var e = require;
var t = module;
cc.Enum({red: 1, blue: 2});
var n = cc.Enum({black: 1, yellow: 2, clamp: 3});
cc.Class({
    extends: cc.Component,
    editor: {executeInEditMode: !0},
    properties: {
        pothookColor: {type: cc.Enum(n), default: n.black},
        ballSp: cc.Sprite,
        pothookSp: cc.Sprite,
        balloonTex: {type: cc.SpriteFrame, default: []},
        pothookTex: {type: cc.SpriteFrame, default: []},
        clamp: cc.Node
    },
    onLoad: function onLoad() {
        this.setBallonType();
    },
    setBallonType: function setBallonType() {
        this.pothookColor == n.black
            ? ((this.pothookSp.spriteFrame = this.pothookTex[0]),
              (this.pothookSp.node.active = !0),
              (this.clamp.active = !1))
            : this.pothookColor == n.yellow
            ? ((this.pothookSp.spriteFrame = this.pothookTex[1]),
              (this.pothookSp.node.active = !0),
              (this.clamp.active = !1))
            : this.pothookColor == n.clamp && ((this.pothookSp.node.active = !1), (this.clamp.active = !0));
    },
    start: function start() {}
});
