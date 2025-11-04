var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {tangentSpeed: 5, fanNode: cc.Node},
    onLoad: function onLoad() {
        this.fanNodeJs = this.fanNode.getComponent("kljjwFan");
    },
    onPreSolve: function onPreSolve(e) {
        this.fanNodeJs && this.fanNodeJs._isOpen ? e.setTangentSpeed(this.tangentSpeed) : e.setTangentSpeed(0.5);
    }
});
