var e = require;
var t = module;
var n = e("kljjwGameConfig"),
    i = cc.Enum({GoOnPatrol: 1, Trace: 2, Attack: 3, GoHome: 4});
cc.Class({
    extends: cc.Component,
    properties: {
        water: cc.Node,
        mans: {type: cc.Node, default: []},
        shakeSkeleton: sp.Skeleton,
        sharkAnim: cc.Animation,
        _nowStatu: i.GoOnPatrol,
        _moveAnimPlaying: !1
    },
    onLoad: function onLoad() {
        this._shakeSkeleton = this.node.getComponent(sp.Skeleton);
    },
    start: function start() {
        (this.sharkInitPos = this.node.position), this.changeSharkStatu(i.GoOnPatrol), (this._prey = null);
    },
    changeSharkStatu: function changeSharkStatu(e) {
        var t = this,
            o = this._nowStatu;
        if (e != o) {
            switch (o) {
                case i.GoOnPatrol:
                    this.sharkAnim.stop();
                    break;
                case i.Trace:
                    break;
                case i.Attack:
                    var a = this.water.getChildByName("top").convertToWorldSpaceAR(cc.v2(0, 0)),
                        s = this.node.parent.convertToNodeSpaceAR(a);
                    this.node.runAction(
                        cc.sequence(
                            cc.moveTo(0.8, cc.v2(s.x, s.y - this.node.height / 4)),
                            cc.callFunc(function () {
                                t.sharkAnim.play(), t.changeSharkStatu(i.GoOnPatrol);
                            })
                        )
                    );
                    break;
                case i.GoHome:
            }
            switch (((this._nowStatu = e), e)) {
                case i.GoOnPatrol:
                case i.Trace:
                    break;
                case i.Attack:
                    this._shakeSkeleton.setAnimation(1, "shayu", !1),
                        this._prey &&
                            (this._prey.getComponent("kljjwMan").manDied(n.MAN_ANIMATION.GJSHAYU), (this._prey = null)),
                        this.scheduleOnce(function () {
                            t.changeSharkStatu(i.GoHome);
                        }, 0.5);
                    break;
                case i.GoHome:
            }
        }
    },
    update: function update() {
        if (this._nowStatu == i.GoOnPatrol) {
            var e = this.water.getChildByName("top").convertToWorldSpaceAR(cc.v2(0, 0)),
                t = this.node.parent.convertToNodeSpaceAR(e);
            this.node.y = t.y - this.node.height / 4;
            for (var o = 0; o < this.mans.length; o++) {
                var a = this.mans[o],
                    s = a.getComponent("kljjwMan");
                if (s._inWater && s._nowManStatu != n.MAN_STATU.DIED)
                    return (
                        console.log("发现敌人"),
                        (this._prey = a),
                        (s._nowManStatu = n.MAN_STATU.READYDIED),
                        void this.changeSharkStatu(i.Trace)
                    );
            }
        } else if (this._nowStatu == i.Trace) {
            var c = this._prey;
            if (c) {
                var r = c.convertToWorldSpaceAR(cc.v2(0, 0)),
                    h = this.node.parent.convertToNodeSpaceAR(r),
                    l = h.x > this.node.x ? 1 : -1,
                    d = h.y > this.node.y ? 1 : -1;
                (this.node.scaleX = 1 == l ? 1 : -1), (this.node.x += 15 * l), (this.node.y += 15 * d);
                var m = (h.x - this.node.x) * (h.x - this.node.x),
                    p = (h.y - this.node.y) * (h.y - this.node.y);
                Math.sqrt(m + p) < 200 && this.changeSharkStatu(i.Attack);
            } else console.log("追击没有发现猎物");
        }
    }
});
