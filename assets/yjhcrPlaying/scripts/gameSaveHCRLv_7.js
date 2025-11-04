var e = require;
var t = module;
var o = exports;
var _r50,
    n =
        (this && this.__extends) ||
        ((_r50 = function r(e, t) {
            return (_r50 =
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
            _r50(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = e("gameSaveHCRCloud"),
    p = e("gameSaveHCRMan"),
    u = e("gameSaveHCRLevelBase"),
    l = cc._decorator,
    s = l.ccclass,
    f = l.property,
    v = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.manScript = null), (t.cloudNode = null), t;
        }
        return (
            n(t, e),
            (t.prototype.doLvSpecialLogic = function () {
                var e = this.cloudNode.x;
                this.cloudNode.runAction(
                    cc
                        .sequence(cc.moveTo(3, cc.v2(-500, this.cloudNode.y)), cc.moveTo(3, cc.v2(e, this.cloudNode.y)))
                        .repeatForever()
                ),
                    this.cloudNode.getComponent(i.default).doSchedule();
            }),
            (t.prototype.doTouchEndLogic = function () {}),
            (t.prototype.checkGameEndStatu = function () {
                var e = this.manScript._isAlive ? u.OVER_STATU.SUCCESS : u.OVER_STATU.FAIL;
                if (this.passCondition == u.PASS_CONDITION.TOUCH) {
                    e = u.OVER_STATU.FAIL;
                    var t = !0;
                    this.manScript.otherCollider && (t = this.manScript.otherCollider.active),
                        ((this.manScript.otherGroup == c.ELEM_GROUNP.FOOD && !t) ||
                            (this.manScript.otherGroup == c.ELEM_GROUNP.FOOD1 && t)) &&
                            (e = u.OVER_STATU.SUCCESS);
                } else
                    this.passCondition == u.PASS_CONDITION.CHUANYUE
                        ? (e = this.manScript._isLine >= 2 ? u.OVER_STATU.SUCCESS : u.OVER_STATU.FAIL)
                        : (this.passCondition, u.PASS_CONDITION.STOP);
                return e;
            }),
            a([f(p.default)], t.prototype, "manScript", void 0),
            a([f(cc.Node)], t.prototype, "cloudNode", void 0),
            a([s], t)
        );
    })(u.default);
o.default = v;
