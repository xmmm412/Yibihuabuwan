var e = require;
var t = module;
var o = exports;
var _r33,
    n =
        (this && this.__extends) ||
        ((_r33 = function r(e, t) {
            return (_r33 =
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
            _r33(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRGunner"),
    i = e("gameSaveHCRMan"),
    p = e("gameSaveHCRLevelBase"),
    u = cc._decorator,
    l = u.ccclass,
    s = u.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.gunnerScript = null), (t.gunnerScript1 = null), (t.gunnerScript2 = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.doLvSpecialLogic = function () {
                this.playGunner();
            }),
            (t.prototype.playGunner = function () {
                this.gunnerScript.doShoot(), this.gunnerScript1.doShoot(), this.gunnerScript2.doShoot();
            }),
            (t.prototype.checkGameEndStatu = function () {
                return this.manScript._isAlive ? p.OVER_STATU.SUCCESS : p.OVER_STATU.FAIL;
            }),
            a([s(i.default)], t.prototype, "manScript", void 0),
            a([s(c.default)], t.prototype, "gunnerScript", void 0),
            a([s(c.default)], t.prototype, "gunnerScript1", void 0),
            a([s(c.default)], t.prototype, "gunnerScript2", void 0),
            a([l], t)
        );
    })(p.default);
o.default = f;
