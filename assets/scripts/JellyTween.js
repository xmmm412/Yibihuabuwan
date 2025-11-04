var e = require;
var t = module;
var o = exports;
var _n2,
    i =
        (this && this.__extends) ||
        ((_n2 = function n(e, t) {
            return (_n2 =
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
            _n2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = cc._decorator,
    s = a.ccclass,
    c = a.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.frequency = 4),
                (t.decay = 2),
                (t.pressScale = 0.2),
                (t.totalTime = 1),
                (t.interval = 1),
                (t.playOnLoad = !1),
                (t.originalScale = 1),
                (t.tween = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.start = function () {
                (this.originalScale = this.node.scale), this.playOnLoad && this.play();
            }),
            (t.prototype.play = function (e) {
                var t = this,
                    o = null != e && e > 0 ? e : 1e9,
                    n = 0.2 * this.totalTime,
                    i = 0.15 * this.totalTime,
                    r = 0.65 * this.totalTime,
                    a = this.pressScale / i;
                this.tween = cc
                    .tween(this.node)
                    .repeat(
                        o,
                        cc
                            .tween()
                            .to(
                                n,
                                {
                                    scaleX: this.originalScale + this.pressScale,
                                    scaleY: this.originalScale - this.pressScale
                                },
                                {easing: "sineOut"}
                            )
                            .to(i, {scaleX: this.originalScale, scaleY: this.originalScale})
                            .to(r, {
                                scaleX: {
                                    value: this.originalScale,
                                    progress: function progress(e, o, n, i) {
                                        return o - t.getDifference(a, i);
                                    }
                                },
                                scaleY: {
                                    value: this.originalScale,
                                    progress: function progress(e, o, n, i) {
                                        return o + t.getDifference(a, i);
                                    }
                                }
                            })
                            .delay(this.interval)
                    )
                    .start();
            }),
            (t.prototype.stop = function () {
                this.tween && this.tween.stop(), this.node.setScale(this.originalScale);
            }),
            (t.prototype.getDifference = function (e, t) {
                var o = this.frequency * Math.PI * 2;
                return e * (Math.sin(t * o) / Math.exp(this.decay * t) / o);
            }),
            r([c({})], t.prototype, "frequency", void 0),
            r([c({})], t.prototype, "decay", void 0),
            r([c({})], t.prototype, "pressScale", void 0),
            r([c({})], t.prototype, "totalTime", void 0),
            r([c({})], t.prototype, "interval", void 0),
            r([c({})], t.prototype, "playOnLoad", void 0),
            r([s], t)
        );
    })(cc.Component);
o.default = l;
