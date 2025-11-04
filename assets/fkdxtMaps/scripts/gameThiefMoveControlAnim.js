var e = require;
var t = module;
var o = exports;
var _c8,
    n =
        (this && this.__extends) ||
        ((_c8 = function c(e, t) {
            return (_c8 =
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
            _c8(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var i = e("gameThiefGameUtils"),
    a = cc._decorator,
    s = a.ccclass,
    p = a.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.leftPos = null),
                (t.rightPos = null),
                (t.toLeft = !0),
                (t.mul = 1),
                (t.needChangeDir = !1),
                (t.targetPos = null),
                (t.readyPos = null),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.start = function () {
                (this.targetPos = this.toLeft ? this.leftPos : this.rightPos),
                    (this.readyPos = this.toLeft ? this.rightPos : this.leftPos);
            }),
            (t.prototype.update = function () {
                var e = cc.v2(this.node.x, this.node.y),
                    t = this.targetPos
                        .sub(e)
                        .normalize()
                        .mul(1 * this.mul);
                if (
                    ((this.node.x += t.x),
                    (this.node.y += t.y),
                    i.default.getTwoPointDis(this.node.position, this.targetPos) <= 10)
                ) {
                    var o = cc.v2(this.targetPos.x + 0, this.targetPos.y + 0);
                    if (((this.targetPos = this.readyPos), (this.readyPos = o), this.needChangeDir)) {
                        var c = Math.abs(this.node.scaleX);
                        this.node.scaleX = this.targetPos == this.leftPos ? -c : c;
                    }
                }
            }),
            r([p(cc.Vec2)], t.prototype, "leftPos", void 0),
            r([p(cc.Vec2)], t.prototype, "rightPos", void 0),
            r([p(cc.Boolean)], t.prototype, "toLeft", void 0),
            r([p(cc.Integer)], t.prototype, "mul", void 0),
            r([p(cc.Boolean)], t.prototype, "needChangeDir", void 0),
            r([s], t)
        );
    })(cc.Component);
o.default = f;
