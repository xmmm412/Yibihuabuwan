var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {showTime: 0.5, deleayTime: 2e3},
    onEnable: function onEnable() {
        var e = this;
        this &&
            this.node &&
            this.node.opacity &&
            ((this.node.opacity = 0),
            setTimeout(function () {
                e.node && e.node.runAction(cc.fadeIn(e.showTime));
            }, this.deleayTime));
    },
    start: function start() {}
});
