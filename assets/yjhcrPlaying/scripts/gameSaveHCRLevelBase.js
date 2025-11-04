var e = require;
var t = module;
var o = exports;
var _r9,
    n =
        (this && this.__extends) ||
        ((_r9 = function r(e, t) {
            return (_r9 =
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
            _r9(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
Object.defineProperty(o, "__esModule", {value: !0}), (o.OVER_STATU = o.PASS_CONDITION = void 0);
var c,
    i = cc._decorator,
    p = i.ccclass,
    u = i.property;
(function (e) {
    (e[(e.ALIVE = 0)] = "ALIVE"),
        (e[(e.TOUCH = 1)] = "TOUCH"),
        (e[(e.CHUANYUE = 2)] = "CHUANYUE"),
        (e[(e.STOP = 3)] = "STOP");
})((c = o.PASS_CONDITION || (o.PASS_CONDITION = {}))),
    (function (e) {
        (e[(e.SUCCESS = 1)] = "SUCCESS"), (e[(e.FAIL = 2)] = "FAIL"), (e[(e.HOLD = 3)] = "HOLD");
    })(o.OVER_STATU || (o.OVER_STATU = {}));
var l = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        return (t.passCondition = c.ALIVE), (t.manNode = null), (t.toDynamicArray = []), (t.guideNode = null), t;
    }
    return (
        n(t, e),
        (t.prototype.onLoad = function () {
            for (var e = 0; e < this.guideNode.childrenCount; e++) {
                this.guideNode.children[e].color = cc.color(0, 0, 0);
            }
        }),
        (t.prototype.onEnable = function () {
            this.guideNode && (this.guideNode.active = !1);
        }),
        (t.prototype.showGuide = function () {
            this.guideNode.active = !0;
        }),
        (t.prototype.isUseGuide = function () {
            return this.guideNode.active;
        }),
        (t.prototype.setToDynamic = function () {
            for (var e = 0; e < this.toDynamicArray.length; e++) {
                this.toDynamicArray[e].type = cc.RigidBodyType.Dynamic;
            }
        }),
        a([u({type: cc.Enum(c)})], t.prototype, "passCondition", void 0),
        a([u(cc.Node)], t.prototype, "manNode", void 0),
        a([u(cc.RigidBody)], t.prototype, "toDynamicArray", void 0),
        a([u(cc.Node)], t.prototype, "guideNode", void 0),
        a([p], t)
    );
})(cc.Component);
o.default = l;
