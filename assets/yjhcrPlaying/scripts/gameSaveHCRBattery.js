var e = require;
var t = module;
var o = exports;
var _r2,
    n =
        (this && this.__extends) ||
        ((_r2 = function r(e, t) {
            return (_r2 =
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
            _r2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = cc._decorator,
    p = i.ccclass,
    u = i.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.bulletPrefab = null), (t.gunNode = null), (t.top = null), (t.bottom = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.doShoot = function () {
                c.default.openEffect("battery");
                var e = Math.atan2(this.bottom.y - this.top.y, this.bottom.x - this.top.x) / 0.017453292,
                    t = cc.instantiate(this.bulletPrefab),
                    o = t.getComponent(cc.RigidBody);
                (o.type = cc.RigidBodyType.Dynamic), this.gunNode.addChild(t);
                var r = this.top.convertToWorldSpaceAR(cc.v2(0, 0)),
                    n = this.gunNode.convertToNodeSpaceAR(r);
                (t.x = n.x), (t.y = n.y);
                var a = e + 180;
                t.angle = a;
                var i = ((2 * Math.PI) / 360) * a,
                    p = 10 * Math.sin(i),
                    u = 10 * Math.cos(i);
                o.linearVelocity = cc.v2(60 * u, 60 * p);
            }),
            a([u(cc.Prefab)], t.prototype, "bulletPrefab", void 0),
            a([u(cc.Node)], t.prototype, "gunNode", void 0),
            a([u(cc.Node)], t.prototype, "top", void 0),
            a([u(cc.Node)], t.prototype, "bottom", void 0),
            a([p], t)
        );
    })(cc.Component);
o.default = l;
