var e = require;
var t = module;
var o = exports;
var _c9,
    n =
        (this && this.__extends) ||
        ((_c9 = function c(e, t) {
            return (_c9 =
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
            _c9(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, c) {
            var n,
                r = arguments.length,
                i = r < 3 ? t : null === c ? (c = Object.getOwnPropertyDescriptor(t, o)) : c;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                i = Reflect.decorate(e, t, o, c);
            else
                for (var a = e.length - 1; a >= 0; a--) {
                    (n = e[a]) && (i = (r < 3 ? n(i) : r > 3 ? n(t, o, i) : n(t, o)) || i);
                }
            return r > 3 && i && Object.defineProperty(t, o, i), i;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var i = e("gameThiefGameData"),
    a = cc._decorator,
    s = a.ccclass,
    p = a.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.concatNodeArray = []), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {
                var e = this;
                i.default.IS_SHIELD_TOUCH_ERROR = !0;
                for (var t = 0; t < this.concatNodeArray.length; t++) {
                    this.concatNodeArray[t].active = !1;
                }
                this.node.runAction(
                    cc
                        .sequence(
                            cc.delayTime(2),
                            cc.fadeTo(1.5, 100),
                            cc.callFunc(function () {
                                i.default.IS_SHIELD_TOUCH_ERROR = !1;
                                for (var t = 0; t < e.concatNodeArray.length; t++) {
                                    e.concatNodeArray[t].active = !0;
                                }
                            }),
                            cc.fadeOut(0.5),
                            cc.delayTime(3),
                            cc.fadeTo(0.5, 100),
                            cc.callFunc(function () {
                                i.default.IS_SHIELD_TOUCH_ERROR = !0;
                                for (var t = 0; t < e.concatNodeArray.length; t++) {
                                    e.concatNodeArray[t].active = !1;
                                }
                            }),
                            cc.fadeIn(1.5)
                        )
                        .repeatForever()
                );
            }),
            r([p(cc.Node)], t.prototype, "concatNodeArray", void 0),
            r([s], t)
        );
    })(cc.Component);
o.default = f;
