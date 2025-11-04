var e = require;
var t = module;
var o = exports;
var _r48,
    n =
        (this && this.__extends) ||
        ((_r48 = function r(e, t) {
            return (_r48 =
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
            _r48(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRLevelBase"),
    i = cc._decorator,
    p = i.ccclass,
    u = i.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.foodNode_1 = null), (t.foodNode_2 = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {}),
            (t.prototype.checkGameEndStatu = function () {
                var e = c.OVER_STATU.HOLD;
                return this.foodNode_1.active || this.foodNode_2.active || (e = c.OVER_STATU.SUCCESS), e;
            }),
            a([u(cc.Node)], t.prototype, "foodNode_1", void 0),
            a([u(cc.Node)], t.prototype, "foodNode_2", void 0),
            a([p], t)
        );
    })(c.default);
o.default = l;
