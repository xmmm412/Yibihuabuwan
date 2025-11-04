var e = require;
var t = module;
var o = exports;
var _r5,
    n =
        (this && this.__extends) ||
        ((_r5 = function r(e, t) {
            return (_r5 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (e, t) {
                        e.__proto__ = t;
                    }) ||
                function (e, t) {
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function o() {
                this.constructor = e;
            }
            _r5(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    a =
        (this && this.__decorate) ||
        function (e, t, o, r) {
            var n,
                a = arguments.length,
                c = a < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, r);
            else
                for (var i = e.length - 1; i >= 0; i--) {
                    (n = e[i]) && (c = (a < 3 ? n(c) : a > 3 ? n(t, o, c) : n(t, o)) || c);
                }
            return a > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("gameSaveHCRGameUtils"),
    i = e("gameSaveHCRFan"),
    p = cc._decorator,
    u = p.ccclass,
    l = p.property,
    s = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.nodeRigid = null),
                (t.fanScript = null),
                (t.speed = cc.v2(0, 0)),
                (t.checkDistance = !0),
                (t._haveForce = !1),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.update = function () {
                if (this.fanScript._affectAreaRect) {
                    var e = this.node.convertToWorldSpaceAR(cc.v2(0, 0)),
                        t = new cc.Rect(e.x, e.y, this.node.width, this.node.height);
                    if (cc.Intersection.rectRect(t, this.fanScript._affectAreaRect)) {
                        var o = c.default.getTwoPointDis(e, this.fanScript._fanWorldPos),
                            r = this.fanScript.affectAreaNode,
                            n = this.speed;
                        if (this.checkDistance) {
                            var a =
                                1 -
                                o /
                                    (r.width > r.height
                                        ? this.fanScript.affectAreaNode.width
                                        : this.fanScript.affectAreaNode.height);
                            n = cc.v2(this.speed.x * a, this.speed.y * a);
                        }
                        this.nodeRigid.applyForceToCenter(n, !0);
                    }
                }
            }),
            a([l(cc.RigidBody)], t.prototype, "nodeRigid", void 0),
            a([l(i.default)], t.prototype, "fanScript", void 0),
            a([l(cc.Vec2)], t.prototype, "speed", void 0),
            a([l(cc.Boolean)], t.prototype, "checkDistance", void 0),
            a([u], t)
        );
    })(cc.Component);
o.default = s;
