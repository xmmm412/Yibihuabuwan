var e = require;
var t = module;
var o = exports;
var _r6,
    n =
        (this && this.__extends) ||
        ((_r6 = function r(e, t) {
            return (_r6 =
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
            _r6(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = cc._decorator,
    i = c.ccclass,
    p = c.property,
    u = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.affectAreaNode = null), (t._fanWorldPos = null), (t._affectAreaRect = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {
                var e = this;
                setTimeout(function () {
                    var t = e.affectAreaNode.convertToWorldSpaceAR(cc.v2(0, 0));
                    (e._fanWorldPos = t),
                        (e._affectAreaRect = new cc.Rect(t.x, t.y, e.affectAreaNode.width, e.affectAreaNode.height));
                }, 100);
            }),
            a([p(cc.Node)], t.prototype, "affectAreaNode", void 0),
            a([i], t)
        );
    })(cc.Component);
o.default = u;
