var e = require;
var t = module;
var o = exports;
var _r68,
    n =
        (this && this.__extends) ||
        ((_r68 = function r(e, t) {
            return (_r68 =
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
            _r68(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    p = e("gameSaveHCRGameUtils"),
    u = cc._decorator,
    l = u.ccclass,
    s = u.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.speed = cc.v2(0, 0)), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onBeginContact = function (e, t, o) {
                if (!i.default.IS_GAME_OVER) {
                    var r = t.node,
                        n = o.node,
                        a = r.group,
                        u = n.group;
                    a == c.ELEM_GROUNP.TRAMPOLINE &&
                        ((u != c.ELEM_GROUNP.MAN && u != c.ELEM_GROUNP.LINE && u != c.ELEM_GROUNP.FOOD) ||
                            (p.default.openEffect("Trampoline"),
                            (n.getComponent(cc.RigidBody).linearVelocity = cc.v2(this.speed.x, this.speed.y))));
                }
            }),
            a([s(cc.Vec2)], t.prototype, "speed", void 0),
            a([l], t)
        );
    })(cc.Component);
o.default = f;
