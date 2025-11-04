var e = require;
var t = module;
var o = exports;
var _n7,
    i =
        (this && this.__extends) ||
        ((_n7 = function n(e, t) {
            return (_n7 =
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
            _n7(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                c = arguments.length,
                a = c < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (i = e[r]) && (a = (c < 3 ? i(a) : c > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return c > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = cc._decorator,
    r = a.ccclass,
    s = a.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.color = cc.color(0, 0, 0).fromHEX("#fce302")), (t.graphics = null), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                (this.graphics = this.node.addComponent(cc.Graphics)),
                    (this.graphics.fillColor = this.color),
                    (this.graphics.lineCap = cc.Graphics.LineCap.ROUND);
            }),
            (t.prototype.start = function () {
                this.fill();
            }),
            (t.prototype.fill = function () {
                this.graphics.clear();
                try {
                    var e = this.node.getComponent(cc.PhysicsPolygonCollider).points;
                    this.graphics.moveTo(e[0].x, e[0].y);
                    for (var t = 1; t < e.length; t++) {
                        this.graphics.lineTo(e[t].x, e[t].y);
                    }
                    this.graphics.close(), this.graphics.fill();
                } catch (o) {
                    console.log("polygon fill error,errMsg:" + o);
                }
            }),
            c([s(cc.Color)], t.prototype, "color", void 0),
            c([r], t)
        );
    })(cc.Component);
o.default = l;
