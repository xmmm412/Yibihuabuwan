var e = require;
var t = module;
var o = exports;
var _r29,
    n =
        (this && this.__extends) ||
        ((_r29 = function r(e, t) {
            return (_r29 =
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
            _r29(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = e("gameSaveHCRGameUtils"),
    p = e("gameSaveHCRMan"),
    u = e("gameSaveHCRSword"),
    l = e("gameSaveHCRLevelBase"),
    s = cc._decorator,
    f = s.ccclass,
    v = s.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.sword1 = null), (t.sword2 = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                i.default.openEffect("jianqi"),
                    i.default.openEffect("jianqi"),
                    this.sword1.doShoot(),
                    this.sword2.doShoot();
            }),
            (t.prototype.checkGameEndStatu = function () {
                var e = this.manScript._isAlive ? l.OVER_STATU.SUCCESS : l.OVER_STATU.FAIL;
                return (
                    this.passCondition == l.PASS_CONDITION.TOUCH
                        ? (this.manScript.otherGroup != c.ELEM_GROUNP.FOOD &&
                              this.manScript.otherGroup != c.ELEM_GROUNP.FOOD1 &&
                              null != this.manScript.otherGroup &&
                              this.manScript.otherGroup != c.ELEM_GROUNP.LINE) ||
                          (e = this.manScript._isAlive ? l.OVER_STATU.FAIL : l.OVER_STATU.SUCCESS)
                        : this.passCondition == l.PASS_CONDITION.CHUANYUE
                        ? (e = this.manScript._isLine >= 2 ? l.OVER_STATU.SUCCESS : l.OVER_STATU.FAIL)
                        : (this.passCondition, l.PASS_CONDITION.STOP),
                    e
                );
            }),
            a([v(p.default)], t.prototype, "manScript", void 0),
            a([v(u.default)], t.prototype, "sword1", void 0),
            a([v(u.default)], t.prototype, "sword2", void 0),
            a([f], t)
        );
    })(l.default);
o.default = d;
