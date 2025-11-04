var e = require;
var t = module;
var o = exports;
var _n5,
    r =
        (this && this.__extends) ||
        ((_n5 = function n(e, t) {
            return (_n5 =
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
            _n5(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var r,
                i = arguments.length,
                c = i < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, n);
            else
                for (var l = e.length - 1; l >= 0; l--) {
                    (r = e[l]) && (c = (i < 3 ? r(c) : i > 3 ? r(t, o, c) : r(t, o)) || c);
                }
            return i > 3 && c && Object.defineProperty(t, o, c), c;
        },
    c =
        (this && this.__awaiter) ||
        function (e, t, o, n) {
            return new (o || (o = Promise))(function (r, i) {
                function c(e) {
                    try {
                        s(n.next(e));
                    } catch (t) {
                        i(t);
                    }
                }
                function l(e) {
                    try {
                        s(n.throw(e));
                    } catch (t) {
                        i(t);
                    }
                }
                function s(e) {
                    var t;
                    e.done
                        ? r(e.value)
                        : ((t = e.value),
                          t instanceof o
                              ? t
                              : new o(function (e) {
                                    e(t);
                                })).then(c, l);
                }
                s((n = n.apply(e, t || [])).next());
            });
        },
    l =
        (this && this.__generator) ||
        function (e, t) {
            var o,
                n,
                r,
                i,
                c = {
                    label: 0,
                    sent: function sent() {
                        if (1 & r[0]) throw r[1];
                        return r[1];
                    },
                    trys: [],
                    ops: []
                };
            return (
                (i = {next: l(0), throw: l(1), return: l(2)}),
                "function" == typeof Symbol &&
                    (i[Symbol.iterator] = function () {
                        return this;
                    }),
                i
            );
            function l(e) {
                return function (t) {
                    return s([e, t]);
                };
            }
            function s(i) {
                if (o) throw new TypeError("Generator is already executing.");
                for (; c; ) {
                    try {
                        if (
                            ((o = 1),
                            n &&
                                (r =
                                    2 & i[0]
                                        ? n.return
                                        : i[0]
                                        ? n.throw || ((r = n.return) && r.call(n), 0)
                                        : n.next) &&
                                !(r = r.call(n, i[1])).done)
                        )
                            return r;
                        switch (((n = 0), r && (i = [2 & i[0], r.value]), i[0])) {
                            case 0:
                            case 1:
                                r = i;
                                break;
                            case 4:
                                return c.label++, {value: i[1], done: !1};
                            case 5:
                                c.label++, (n = i[1]), (i = [0]);
                                continue;
                            case 7:
                                (i = c.ops.pop()), c.trys.pop();
                                continue;
                            default:
                                if (!(r = (r = c.trys).length > 0 && r[r.length - 1]) && (6 === i[0] || 2 === i[0])) {
                                    c = 0;
                                    continue;
                                }
                                if (3 === i[0] && (!r || (i[1] > r[0] && i[1] < r[3]))) {
                                    c.label = i[1];
                                    break;
                                }
                                if (6 === i[0] && c.label < r[1]) {
                                    (c.label = r[1]), (r = i);
                                    break;
                                }
                                if (r && c.label < r[2]) {
                                    (c.label = r[2]), c.ops.push(i);
                                    break;
                                }
                                r[2] && c.ops.pop(), c.trys.pop();
                                continue;
                        }
                        i = t.call(e, c);
                    } catch (l) {
                        (i = [6, l]), (n = 0);
                    } finally {
                        o = r = 0;
                    }
                }
                if (5 & i[0]) throw i[1];
                return {value: i[0] ? i[1] : void 0, done: !0};
            }
        };
Object.defineProperty(o, "__esModule", {value: !0});
var s = e("OyhcrGameConfig"),
    a = e("oyhcrScrollViewPlus"),
    u = cc._decorator,
    p = u.ccclass,
    f = u.property,
    h = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.scrollViewPlus = null), (t.scrollViewItemPrefab = null), t;
        }
        return (
            r(t, e),
            (t.prototype.onLoad = function () {}),
            (t.prototype.onEnable = function () {
                this.scrollViewPlus.scrollToTop(0.01);
            }),
            (t.prototype.onFramingLoadBtnClick = function () {
                return c(this, void 0, void 0, function () {
                    var e;
                    return l(this, function (t) {
                        switch (t.label) {
                            case 0:
                                return (
                                    this.scrollViewPlus.content.destroyAllChildren(),
                                    cc.log("加载开始***********"),
                                    (e = s.default.MAX_LEVEL),
                                    [4, this.executePreFrame(this._getItemGenerator(e), 1)]
                                );
                            case 1:
                                return t.sent(), this.scrollViewPlus.optDc(), cc.log("加载完成*************"), [2];
                        }
                    });
                });
            }),
            (t.prototype.executePreFrame = function (e, t) {
                var o = this;
                return new Promise(function (n) {
                    var r = e,
                        i = function i() {
                            for (var e = new Date().getTime(), c = r.next(); ; c = r.next()) {
                                if (null == c || c.done) return void n(!0);
                                if (new Date().getTime() - e > t)
                                    return void o.scheduleOnce(function () {
                                        i();
                                    });
                            }
                        };
                    i();
                });
            }),
            (t.prototype._getItemGenerator = function (e) {
                var t;
                return l(this, function (o) {
                    switch (o.label) {
                        case 0:
                            (t = 1), (o.label = 1);
                        case 1:
                            return t <= e ? [4, this._initScrollViewItemPrefab(t)] : [3, 4];
                        case 2:
                            o.sent(), (o.label = 3);
                        case 3:
                            return t++, [3, 1];
                        case 4:
                            return [2];
                    }
                });
            }),
            (t.prototype._initScrollViewItemPrefab = function (e) {
                var t = cc.instantiate(this.scrollViewItemPrefab);
                (t.parent = this.scrollViewPlus.content), t.getComponent("oyhcrLevelItem").init(e);
            }),
            i([f(a.default)], t.prototype, "scrollViewPlus", void 0),
            i([f(cc.Prefab)], t.prototype, "scrollViewItemPrefab", void 0),
            i([p], t)
        );
    })(cc.Component);
o.default = h;
