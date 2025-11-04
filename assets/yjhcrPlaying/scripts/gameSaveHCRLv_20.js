var e = require;
var t = module;
var o = exports;
var _r20,
    n =
        (this && this.__extends) ||
        ((_r20 = function r(e, t) {
            return (_r20 =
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
            _r20(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRMan"),
    i = e("gameSaveHCRSword"),
    p = e("gameSaveHCRLevelBase"),
    u = cc._decorator,
    l = u.ccclass,
    s = u.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.manScript = null),
                (t.donghua = null),
                (t.donghuaAni = null),
                (t.donghua1 = null),
                (t.donghuaAni1 = null),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                var e = this;
                this.donghua.doShoot(),
                    this.donghuaAni.getComponent(cc.Animation).play(),
                    setTimeout(function () {
                        e.donghuaAni.getComponent(cc.Animation).stop();
                    }, 1300),
                    this.donghua1.doShoot(),
                    this.donghuaAni1.getComponent(cc.Animation).play(),
                    setTimeout(function () {
                        e.donghuaAni1.getComponent(cc.Animation).stop();
                    }, 1300);
            }),
            (t.prototype.checkGameEndStatu = function () {
                return this.manScript._isAlive ? p.OVER_STATU.SUCCESS : p.OVER_STATU.FAIL;
            }),
            a([s(c.default)], t.prototype, "manScript", void 0),
            a([s(i.default)], t.prototype, "donghua", void 0),
            a([s(cc.Node)], t.prototype, "donghuaAni", void 0),
            a([s(i.default)], t.prototype, "donghua1", void 0),
            a([s(cc.Node)], t.prototype, "donghuaAni1", void 0),
            a([l], t)
        );
    })(p.default);
o.default = f;
