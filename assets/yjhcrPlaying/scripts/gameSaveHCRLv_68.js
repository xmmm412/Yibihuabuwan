var e = require;
var t = module;
var o = exports;
var _r44,
    n =
        (this && this.__extends) ||
        ((_r44 = function r(e, t) {
            return (_r44 =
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
            _r44(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = e("gameSaveHCRLevelBase"),
    p = cc._decorator,
    u = p.ccclass,
    l = p.property,
    s = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.bombRigid = null), (t.badManScript = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                var e = this;
                setTimeout(function () {
                    e.bombRigid.linearVelocity = cc.v2(-300, 280);
                }, 50);
            }),
            (t.prototype.checkGameEndStatu = function () {
                return this.manScript._isAlive && !this.badManScript._isAlive
                    ? i.OVER_STATU.SUCCESS
                    : i.OVER_STATU.FAIL;
            }),
            a([l(c.default)], t.prototype, "manScript", void 0),
            a([l(cc.RigidBody)], t.prototype, "bombRigid", void 0),
            a([l(c.default)], t.prototype, "badManScript", void 0),
            a([u], t)
        );
    })(i.default);
o.default = s;
