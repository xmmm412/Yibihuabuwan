var e = require;
var t = module;
var o = exports;
var _r56,
    n =
        (this && this.__extends) ||
        ((_r56 = function r(e, t) {
            return (_r56 =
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
            _r56(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRBattery"),
    i = e("gameSaveHCRGunner"),
    p = e("gameSaveHCRMan"),
    u = e("gameSaveHCRLevelBase"),
    l = cc._decorator,
    s = l.ccclass,
    f = l.property,
    v = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.gunnerScript = null), (t.batteryScript = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                for (var e = this, t = 0; t < 3; t++) {
                    setTimeout(function () {
                        e.gunnerScript.doShoot(), e.batteryScript.doShoot();
                    }, 300 * t);
                }
            }),
            (t.prototype.checkGameEndStatu = function () {
                return this.manScript._isAlive ? u.OVER_STATU.SUCCESS : u.OVER_STATU.FAIL;
            }),
            a([f(p.default)], t.prototype, "manScript", void 0),
            a([f(i.default)], t.prototype, "gunnerScript", void 0),
            a([f(c.default)], t.prototype, "batteryScript", void 0),
            a([s], t)
        );
    })(u.default);
o.default = v;
