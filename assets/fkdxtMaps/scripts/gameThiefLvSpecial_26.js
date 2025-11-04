var e = require;
var t = module;
var o = exports;
var _c5,
    n =
        (this && this.__extends) ||
        ((_c5 = function c(e, t) {
            return (_c5 =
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
            _c5(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var i = cc._decorator,
    a = i.ccclass,
    s = i.property,
    p = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.springNode = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.doSpecialLogic = function () {
                var e = this.springNode.scaleY;
                this.springNode.runAction(
                    cc.sequence(
                        cc.scaleTo(0.2, 1, e),
                        cc.scaleTo(0.2, 0, e),
                        cc.scaleTo(0.2, 0.8, e),
                        cc.scaleTo(0.2, 0, e),
                        cc.scaleTo(0.2, 0.5, e),
                        cc.scaleTo(0.2, 0, e)
                    )
                );
            }),
            r([s(cc.Node)], t.prototype, "springNode", void 0),
            r([a], t)
        );
    })(cc.Component);
o.default = p;
