var e = require;
var t = module;
var o = exports;
var _n,
    i =
        (this && this.__extends) ||
        ((_n = function n(e, t) {
            return (_n =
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
            _n(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
        },
    a =
        (this && this.__awaiter) ||
        function (e, t, o, n) {
            return new (o || (o = Promise))(function (i, r) {
                function a(e) {
                    try {
                        c(n.next(e));
                    } catch (t) {
                        r(t);
                    }
                }
                function s(e) {
                    try {
                        c(n.throw(e));
                    } catch (t) {
                        r(t);
                    }
                }
                function c(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                          t instanceof o
                              ? t
                              : new o(function (e) {
                                    e(t);
                                })).then(a, s);
                }
                c((n = n.apply(e, t || [])).next());
            });
        },
    s =
        (this && this.__generator) ||
        function (e, t) {
            var o,
                n,
                i,
                r,
                a = {
                    label: 0,
                    sent: function sent() {
                        if (1 & i[0]) throw i[1];
                        return i[1];
                    },
                    trys: [],
                    ops: []
                };
            return (
                (r = {next: s(0), throw: s(1), return: s(2)}),
                "function" == typeof Symbol &&
                    (r[Symbol.iterator] = function () {
                        return this;
                    }),
                r
            );
            function s(e) {
                return function (t) {
                    return c([e, t]);
                };
            }
            function c(r) {
                if (o) throw new TypeError("Generator is already executing.");
                for (; a; ) {
                    try {
                        if (
                            ((o = 1),
                            n &&
                                (i =
                                    2 & r[0]
                                        ? n.return
                                        : r[0]
                                        ? n.throw || ((i = n.return) && i.call(n), 0)
                                        : n.next) &&
                                !(i = i.call(n, r[1])).done)
                        )
                            return i;
                        switch (((n = 0), i && (r = [2 & r[0], i.value]), r[0])) {
                            case 0:
                            case 1:
                                i = r;
                                break;
                            case 4:
                                return a.label++, {value: r[1], done: !1};
                            case 5:
                                a.label++, (n = r[1]), (r = [0]);
                                continue;
                            case 7:
                                (r = a.ops.pop()), a.trys.pop();
                                continue;
                            default:
                                if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === r[0] || 2 === r[0])) {
                                    a = 0;
                                    continue;
                                }
                                if (3 === r[0] && (!i || (r[1] > i[0] && r[1] < i[3]))) {
                                    a.label = r[1];
                                    break;
                                }
                                if (6 === r[0] && a.label < i[1]) {
                                    (a.label = i[1]), (i = r);
                                    break;
                                }
                                if (i && a.label < i[2]) {
                                    (a.label = i[2]), a.ops.push(r);
                                    break;
                                }
                                i[2] && a.ops.pop(), a.trys.pop();
                                continue;
                        }
                        r = t.call(e, a);
                    } catch (s) {
                        (r = [6, s]), (n = 0);
                    } finally {
                        o = i = 0;
                    }
                }
                if (5 & r[0]) throw r[1];
                return {value: r[0] ? r[1] : void 0, done: !0};
            }
        };
Object.defineProperty(o, "__esModule", {value: !0}), (o.HollowOutShape = void 0);
var c,
    l = cc._decorator,
    u = l.ccclass,
    f = l.property,
    d = l.requireComponent,
    p = l.executeInEditMode,
    h = l.disallowMultiple,
    _ = l.executionOrder;
(function (e) {
    (e[(e.Rect = 1)] = "Rect"), (e[(e.Circle = 2)] = "Circle");
})((c = o.HollowOutShape || (o.HollowOutShape = {})));
var g = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        return (
            (t._effect = null),
            (t._shape = c.Rect),
            (t._center = cc.v2()),
            (t._width = 300),
            (t._height = 300),
            (t._round = 1),
            (t._radius = 200),
            (t._feather = 0.5),
            (t.sprite = null),
            (t.material = null),
            (t.tweenRes = null),
            t
        );
    }
    return (
        i(t, e),
        Object.defineProperty(t.prototype, "effect", {
            get: function get() {
                return this._effect;
            },
            set: function set(e) {
                (this._effect = e), this.init();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "shape", {
            get: function get() {
                return this._shape;
            },
            set: function set(e) {
                (this._shape = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "center", {
            get: function get() {
                return this._center;
            },
            set: function set(e) {
                (this._center = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "width", {
            get: function get() {
                return this._width;
            },
            set: function set(e) {
                (this._width = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "height", {
            get: function get() {
                return this._height;
            },
            set: function set(e) {
                (this._height = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "round", {
            get: function get() {
                return this._round;
            },
            set: function set(e) {
                (this._round = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "radius", {
            get: function get() {
                return this._radius;
            },
            set: function set(e) {
                (this._radius = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(t.prototype, "feather", {
            get: function get() {
                return this._feather;
            },
            set: function set(e) {
                (this._feather = e), this.updateProperties();
            },
            enumerable: !1,
            configurable: !0
        }),
        (t.prototype.onLoad = function () {
            this.init();
        }),
        (t.prototype.resetInEditor = function () {
            this.init();
        }),
        (t.prototype.init = function () {
            return a(this, void 0, void 0, function () {
                return s(this, function () {
                    return this._effect
                        ? ((this.sprite = this.node.getComponent(cc.Sprite)),
                          this.sprite.spriteFrame && (this.sprite.spriteFrame.getTexture().packable = !1),
                          (this.material = cc.Material.create(this._effect)),
                          this.sprite.setMaterial(0, this.material),
                          this.updateProperties(),
                          [2])
                        : [2];
                });
            });
        }),
        (t.prototype.updateProperties = function () {
            switch (this._shape) {
                case c.Rect:
                    this.rect(this._center, this._width, this._height, this._round, this._feather);
                    break;
                case c.Circle:
                    this.circle(this._center, this._radius, this._feather);
            }
        }),
        (t.prototype.rect = function (e, t, o, n, i) {
            if (
                ((this._shape = c.Rect),
                null !== e && (this._center = e),
                null !== t && (this._width = t),
                null !== o && (this._height = o),
                null !== n)
            ) {
                this._round = n >= 0 ? n : 0;
                var r = Math.min(this._width / 2, this._height / 2);
                this._round = this._round <= r ? this._round : r;
            }
            null !== i &&
                ((this._feather = i >= 0 ? i : 0),
                (this._feather = this._feather <= this._round ? this._feather : this._round)),
                this.material.setProperty("size", this.getNodeSize()),
                this.material.setProperty("center", this.getCenter(this._center)),
                this.material.setProperty("width", this.getWidth(this._width)),
                this.material.setProperty("height", this.getHeight(this._height)),
                this.material.setProperty("round", this.getRound(this._round)),
                this.material.setProperty("feather", this.getFeather(this._feather));
        }),
        (t.prototype.circle = function (e, t, o) {
            (this._shape = c.Circle),
                null !== e && (this._center = e),
                null !== t && (this._radius = t),
                null !== o && (this._feather = o >= 0 ? o : 0),
                this.material.setProperty("size", this.getNodeSize()),
                this.material.setProperty("center", this.getCenter(this._center)),
                this.material.setProperty("width", this.getWidth(2 * this._radius)),
                this.material.setProperty("height", this.getHeight(2 * this._radius)),
                this.material.setProperty("round", this.getRound(this._radius)),
                this.material.setProperty("feather", this.getFeather(this._feather));
        }),
        (t.prototype.rectTo = function (e, t, o, n, i, r) {
            var a = this;
            return (
                void 0 === i && (i = 0),
                void 0 === r && (r = 0),
                new Promise(function (s) {
                    cc.Tween.stopAllByTarget(a),
                        a.unscheduleAllCallbacks(),
                        a.tweenRes && a.tweenRes(),
                        (a.tweenRes = s),
                        i > o / 2 && (i = o / 2),
                        i > n / 2 && (i = n / 2),
                        r > i && (r = i),
                        (a._shape = c.Rect),
                        cc
                            .tween(a)
                            .to(e, {center: t, width: o, height: n, round: i, feather: r})
                            .call(function () {
                                a.scheduleOnce(function () {
                                    a.tweenRes && (a.tweenRes(), (a.tweenRes = null));
                                });
                            })
                            .start();
                })
            );
        }),
        (t.prototype.circleTo = function (e, t, o, n) {
            var i = this;
            return (
                void 0 === n && (n = 0),
                new Promise(function (r) {
                    cc.Tween.stopAllByTarget(i),
                        i.unscheduleAllCallbacks(),
                        i.tweenRes && i.tweenRes(),
                        (i.tweenRes = r),
                        (i._shape = c.Circle),
                        cc
                            .tween(i)
                            .to(e, {center: t, radius: o, feather: n})
                            .call(function () {
                                i.scheduleOnce(function () {
                                    i.tweenRes && (i.tweenRes(), (i.tweenRes = null));
                                });
                            })
                            .start();
                })
            );
        }),
        (t.prototype.reset = function () {
            this.rect(cc.v2(), 0, 0, 0, 0);
        }),
        (t.prototype.nodeSize = function () {
            (this._radius = Math.sqrt(this.node.width * this.node.width + this.node.height * this.node.height) / 2),
                this.rect(this.node.getPosition(), this.node.width, this.node.height, 0, 0);
        }),
        (t.prototype.getCenter = function (e) {
            var t = (e.x + this.node.width / 2) / this.node.width,
                o = (-e.y + this.node.height / 2) / this.node.height;
            return cc.v2(t, o);
        }),
        (t.prototype.getNodeSize = function () {
            return cc.v2(this.node.width, this.node.height);
        }),
        (t.prototype.getWidth = function (e) {
            return e / this.node.width;
        }),
        (t.prototype.getHeight = function (e) {
            return e / this.node.width;
        }),
        (t.prototype.getRound = function (e) {
            return e / this.node.width;
        }),
        (t.prototype.getFeather = function (e) {
            return e / this.node.width;
        }),
        r([f], t.prototype, "_effect", void 0),
        r([f({type: cc.EffectAsset, readonly: !0})], t.prototype, "effect", null),
        r([f], t.prototype, "_shape", void 0),
        r([f({type: cc.Enum(c)})], t.prototype, "shape", null),
        r([f], t.prototype, "_center", void 0),
        r([f({})], t.prototype, "center", null),
        r([f], t.prototype, "_width", void 0),
        r(
            [
                f({
                    visible: function visible() {
                        return this.shape === c.Rect;
                    }
                })
            ],
            t.prototype,
            "width",
            null
        ),
        r([f], t.prototype, "_height", void 0),
        r(
            [
                f({
                    visible: function visible() {
                        return this.shape === c.Rect;
                    }
                })
            ],
            t.prototype,
            "height",
            null
        ),
        r([f], t.prototype, "_round", void 0),
        r(
            [
                f({
                    visible: function visible() {
                        return this.shape === c.Rect;
                    }
                })
            ],
            t.prototype,
            "round",
            null
        ),
        r([f], t.prototype, "_radius", void 0),
        r(
            [
                f({
                    visible: function visible() {
                        return this.shape === c.Circle;
                    }
                })
            ],
            t.prototype,
            "radius",
            null
        ),
        r([f], t.prototype, "_feather", void 0),
        r(
            [
                f({
                    visible: function visible() {
                        return this.shape === c.Circle || this.round > 0;
                    }
                })
            ],
            t.prototype,
            "feather",
            null
        ),
        r([u, d(cc.Sprite), p, h, _(-100)], t)
    );
})(cc.Component);
o.default = g;
