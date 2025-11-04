var e = require;
var t = module;
var o = exports;
var _r12,
    n =
        (this && this.__extends) ||
        ((_r12 = function r(e, t) {
            return (_r12 =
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
            _r12(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRGameConfig"),
    i = e("gameSaveHCRMan"),
    p = e("gameSaveHCRLevelBase"),
    u = cc._decorator,
    l = u.ccclass,
    s = u.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.fan = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.doLvSpecialLogic = function () {
                this.fan.getComponent(cc.Animation).play();
            }),
            (t.prototype.checkGameEndStatu = function () {
                var e = this.manScript._isAlive ? p.OVER_STATU.SUCCESS : p.OVER_STATU.FAIL;
                if (this.passCondition == p.PASS_CONDITION.TOUCH) {
                    e = p.OVER_STATU.FAIL;
                    var t = !0;
                    this.manScript.otherCollider && (t = this.manScript.otherCollider.active),
                        ((this.manScript.otherGroup == c.ELEM_GROUNP.FOOD && !t) ||
                            (this.manScript.otherGroup == c.ELEM_GROUNP.FOOD1 && t)) &&
                            (e = p.OVER_STATU.SUCCESS);
                } else
                    this.passCondition == p.PASS_CONDITION.CHUANYUE
                        ? (e = this.manScript._isLine >= 2 ? p.OVER_STATU.SUCCESS : p.OVER_STATU.FAIL)
                        : (this.passCondition, p.PASS_CONDITION.STOP);
                return e;
            }),
            a([s(i.default)], t.prototype, "manScript", void 0),
            a([s(cc.Node)], t.prototype, "fan", void 0),
            a([l], t)
        );
    })(p.default);
o.default = f;
