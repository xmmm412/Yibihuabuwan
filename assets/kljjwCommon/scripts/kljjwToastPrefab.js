var e = require;
var o = module;
cc.Class({
    extends: cc.Component,
    properties: {toastAnim: cc.Animation, contentLabel: cc.Label},
    onLoad: function onLoad() {
        this.toastAnim.on("stop", this.callfunc, this);
    },
    start: function start() {},
    showToast: function showToast(e) {
        (this.contentLabel.string = e + ""), this.toastAnim.play();
    },
    callfunc: function callfunc() {
        this.node.removeFromParent();
    }
});
