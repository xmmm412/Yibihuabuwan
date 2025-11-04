var e = require;
var t = module;
var o = exports;
var _r16,
    n =
        (this && this.__extends) ||
        ((_r16 = function r(e, t) {
            return (_r16 =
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
            _r16(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRAirport"),
    i = e("gameSaveHCRMan"),
    p = e("gameSaveHCRLevelBase"),
    u = cc._decorator,
    l = u.ccclass,
    s = u.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.airportScript = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                var e = this.airportScript.node;
                e.runAction(
                    cc
                        .sequence(
                            cc.moveTo(3, cc.v2(700, e.y)),
                            cc.callFunc(function () {
                                e.removeFromParent();
                            })
                        )
                        .repeatForever()
                ),
                    this.airportScript.getComponent(c.default).doSchedule();
            }),
            (t.prototype.checkGameEndStatu = function () {
                var e = p.OVER_STATU.FAIL;
                return (
                    this.passCondition == p.PASS_CONDITION.ALIVE
                        ? (e = this.manScript._isAlive ? p.OVER_STATU.SUCCESS : p.OVER_STATU.FAIL)
                        : this.passCondition == p.PASS_CONDITION.TOUCH &&
                          (e = this.manScript._isAlive ? p.OVER_STATU.FAIL : p.OVER_STATU.SUCCESS),
                    e
                );
            }),
            a([s(i.default)], t.prototype, "manScript", void 0),
            a([s(c.default)], t.prototype, "airportScript", void 0),
            a([l], t)
        );
    })(p.default);
o.default = f;
