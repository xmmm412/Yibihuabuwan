var e = require;
var t = module;
var o = exports;
var _r57,
    n =
        (this && this.__extends) ||
        ((_r57 = function r(e, t) {
            return (_r57 =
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
            _r57(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = e("gameSaveHCRViewControl"),
    p = e("gameSaveHCRLine"),
    u = e("gameSaveHCRMan"),
    l = e("gameSaveHCRLevelBase"),
    s = cc._decorator,
    f = s.ccclass,
    v = s.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.concatNode = null), (t.manScript = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                var e = i.default.getManager(i.GAME_STATU.GAME).graphicsNodes.getChildByName("newLine");
                if (e) {
                    for (
                        var t = e.getComponent(cc.RigidBody),
                            o = e.getComponent(p.default).points,
                            r = this.concatNode.convertToWorldSpaceAR(cc.v2(0, 0)),
                            n = new cc.Rect(r.x, r.y, this.concatNode.width, this.concatNode.height),
                            a = 0,
                            u = 0;
                        u < o.length && !(c.default.checkPointInRect(o[u], n) && (a += 1) >= 3);
                        u++
                    ) {}
                    a >= 3 && (t.linearVelocity = cc.v2(1e3, 60));
                }
            }),
            (t.prototype.checkGameEndStatu = function () {
                return this.manScript._isAlive ? l.OVER_STATU.FAIL : l.OVER_STATU.SUCCESS;
            }),
            a([v(cc.Node)], t.prototype, "concatNode", void 0),
            a([v(u.default)], t.prototype, "manScript", void 0),
            a([f], t)
        );
    })(l.default);
o.default = d;
