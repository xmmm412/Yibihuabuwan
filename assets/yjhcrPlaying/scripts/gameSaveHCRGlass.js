var e = require;
var t = module;
var o = exports;
var _r7,
    n =
        (this && this.__extends) ||
        ((_r7 = function r(e, t) {
            return (_r7 =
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
            _r7(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = e("gameSaveHCRGameData"),
    p = e("gameSaveHCRViewControl"),
    u = e("gameSaveHCRLine"),
    l = cc._decorator,
    s = l.ccclass,
    f = l.property,
    v = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.count = 60), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onBeginContact = function (e, t, o) {
                if (!i.default.IS_GAME_OVER) {
                    var r = t.node,
                        n = o.node,
                        a = r.group,
                        l = n.group;
                    a == c.ELEM_GROUNP.GLASS &&
                        l == c.ELEM_GROUNP.LINE &&
                        (n.getComponent(u.default).points.length >= this.count
                            ? (this.node.active = !1)
                            : p.default.getManager(p.GAME_STATU.GAME).checkGameOver());
                }
            }),
            a([f(cc.Integer)], t.prototype, "count", void 0),
            a([s], t)
        );
    })(cc.Component);
o.default = v;
