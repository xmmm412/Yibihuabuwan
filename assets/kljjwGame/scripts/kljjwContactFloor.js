var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
    extends: cc.Component,
    properties: {manNodes: {type: cc.Node, default: []}},
    onLoad: function onLoad() {
        (this.nowRate = new Array()), (this.targetRate = this.manNodes.length);
        for (var e = 0; e < this.targetRate.length; e++) {
            this.nowRate[e] = 0;
        }
    },
    start: function start() {},
    onBeginContact: function onBeginContact(e, t, i) {
        var o = this,
            a = i.node,
            s = a.parent;
        if (a.group == n.PHYSICS_GROUP.MANBODY)
            for (
                var c = function c(e) {
                        var t = o.manNodes[e],
                            i = t.getComponent("kljjwMan");
                        i._readyIsInFloor ||
                            i._isInFloor ||
                            i._nowManStatu == n.MAN_STATU.DIED ||
                            (s != t && a != t) ||
                            ((i._readyIsInFloor = !0),
                            i.setNowManAnimate(n.MAN_ANIMATION.HUANCHONG, function () {
                                i._isInFloor = !0;
                            }));
                    },
                    r = 0;
                r < this.manNodes.length;
                r++
            ) {
                c(r);
            }
    }
});
