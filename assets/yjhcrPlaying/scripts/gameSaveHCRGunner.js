var e = require;
var t = module;
var o = exports;
var _r8,
    n =
        (this && this.__extends) ||
        ((_r8 = function r(e, t) {
            return (_r8 =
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
            _r8(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("gameSaveHCRGameUtils"),
    i = e("gameSaveHCRBullet"),
    p = cc._decorator,
    u = p.ccclass,
    l = p.property,
    s = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.bulletPrefab = null),
                (t.gunNode = null),
                (t.top = null),
                (t.bottom = null),
                (t.bulletSpeedMul = 1),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.doShoot = function () {
                c.default.openEffect("bullet");
                var e = Math.atan2(this.bottom.y - this.top.y, this.bottom.x - this.top.x) / 0.017453292,
                    t = cc.instantiate(this.bulletPrefab),
                    o = t.getComponent(i.default);
                this.gunNode.parent.addChild(t);
                var r = this.top.convertToWorldSpaceAR(cc.v2(0, 0)),
                    n = this.gunNode.parent.convertToNodeSpaceAR(r);
                (t.x = n.x), (t.y = n.y);
                var a = e + 180;
                t.angle = a;
                var p = ((2 * Math.PI) / 360) * a,
                    u = 10 * Math.sin(p) * this.bulletSpeedMul,
                    l = 10 * Math.cos(p) * this.bulletSpeedMul;
                o.init(cc.v2(l, u));
            }),
            a([l(cc.Prefab)], t.prototype, "bulletPrefab", void 0),
            a([l(cc.Node)], t.prototype, "gunNode", void 0),
            a([l(cc.Node)], t.prototype, "top", void 0),
            a([l(cc.Node)], t.prototype, "bottom", void 0),
            a([l(cc.Integer)], t.prototype, "bulletSpeedMul", void 0),
            a([u], t)
        );
    })(cc.Component);
o.default = s;
