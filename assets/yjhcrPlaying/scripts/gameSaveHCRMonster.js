var e = require;
var t = module;
var o = exports;
var _r65,
    n =
        (this && this.__extends) ||
        ((_r65 = function r(e, t) {
            return (_r65 =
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
            _r65(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
            return (
                (t.monsterSprite = null),
                (t.monsterSFs = []),
                (t.bottom = null),
                (t.top = null),
                (t.firePrefab = null),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.doShoot = function () {
                var e = this;
                (this.monsterSprite.spriteFrame = this.monsterSFs[1]),
                    setTimeout(function () {
                        c.default.openEffect("eruption");
                        var t = Math.atan2(e.bottom.y - e.top.y, e.bottom.x - e.top.x) / 0.017453292,
                            o = cc.instantiate(e.firePrefab),
                            r = o.getComponent(cc.RigidBody);
                        (r.type = cc.RigidBodyType.Dynamic), (r.gravityScale = 0.5), e.node.parent.addChild(o);
                        var n = e.top.convertToWorldSpaceAR(cc.v2(0, 0)),
                            a = e.node.parent.convertToNodeSpaceAR(n);
                        (o.x = a.x), (o.y = a.y);
                        var i = t + 180;
                        (o.angle = i), (r.linearVelocity = cc.v2(-1e3, 0));
                    }, 200);
            }),
            a([u(cc.Sprite)], t.prototype, "monsterSprite", void 0),
            a([u(cc.SpriteFrame)], t.prototype, "monsterSFs", void 0),
            a([u(cc.Node)], t.prototype, "bottom", void 0),
            a([u(cc.Node)], t.prototype, "top", void 0),
            a([u(cc.Prefab)], t.prototype, "firePrefab", void 0),
            a([p], t)
        );
    })(cc.Component);
o.default = l;
