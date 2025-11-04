var e = require;
var t = module;
var o = exports;
var _n15,
    i =
        (this && this.__extends) ||
        ((_n15 = function n(e, t) {
            return (_n15 =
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
            _n15(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                r = arguments.length,
                a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("OppoModule"),
    s = cc._decorator,
    c = s.ccclass,
    l =
        (s.property,
        (function (e) {
            function t() {
                return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
                i(t, e),
                (t.prototype.start = function () {}),
                (t.prototype.init = function (e, t) {
                    console.log("我来过   然后我走了~~~~    oppoIntersAd"),
                        "function" == typeof t && t(),
                        this.node.removeFromParent();
                }),
                (t.prototype.doClick = function () {
                    a.OppoModule.isClickedHide = !0;
                }),
                r([c], t)
            );
        })(cc.Component));
o.default = l;
