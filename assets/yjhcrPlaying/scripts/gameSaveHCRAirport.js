var e = require;
var t = module;
var o = exports;
var _r,
    n =
        (this && this.__extends) ||
        ((_r = function r(e, t) {
            return (_r =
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
            _r(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
            return (t.airportBombPrefab = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.update = function () {}),
            (t.prototype.onDisable = function () {
                this.unschedule(this.createBomb);
            }),
            (t.prototype.doSchedule = function () {
                this.createBomb(), this.schedule(this.createBomb, 0.5);
            }),
            (t.prototype.createBomb = function () {
                var e = cc.instantiate(this.airportBombPrefab);
                this.node.parent.addChild(e);
                var t = this.node.parent.zIndex;
                (e.zIndex = t - 1), (e.x = this.node.x), (e.y = this.node.y - 50);
            }),
            a([p(cc.Prefab)], t.prototype, "airportBombPrefab", void 0),
            a([i], t)
        );
    })(cc.Component);
o.default = u;
