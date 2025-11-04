var e = require;
var t = module;
var o = exports;
var n =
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
    i =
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
Object.defineProperty(o, "__esModule", {value: !0}), (o.PopupParams = o.PopupShowResult = o.PopupCacheMode = void 0);
var r,
    a,
    s = e("PopupBase");
(function (e) {
    (e[(e.Once = 1)] = "Once"), (e[(e.Normal = 2)] = "Normal"), (e[(e.Frequent = 3)] = "Frequent");
})((r = o.PopupCacheMode || (o.PopupCacheMode = {}))),
    (function (e) {
        (e[(e.Done = 1)] = "Done"), (e[(e.Failed = 2)] = "Failed"), (e[(e.Waiting = 3)] = "Waiting");
    })((a = o.PopupShowResult || (o.PopupShowResult = {})));
var c = (function () {
    function e() {}
    return (
        Object.defineProperty(e, "prefabCache", {
            get: function get() {
                return this._prefabCache;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "nodeCache", {
            get: function get() {
                return this._nodeCache;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "current", {
            get: function get() {
                return this._current;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "queue", {
            get: function get() {
                return this._queue;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "suspended", {
            get: function get() {
                return this._suspended;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "CacheMode", {
            get: function get() {
                return r;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "ShowResult", {
            get: function get() {
                return a;
            },
            enumerable: !1,
            configurable: !0
        }),
        (e.show = function (e, t, o) {
            var r = this;
            return new Promise(function (c) {
                return n(r, void 0, void 0, function () {
                    var r,
                        l,
                        u,
                        f,
                        d = this;
                    return i(this, function (p) {
                        switch (p.label) {
                            case 0:
                                return (
                                    (o = this.parseParams(o)),
                                    this._current || this.locked
                                        ? o && o.immediately
                                            ? ((this.locked = !1), [4, this.suspend()])
                                            : [3, 2]
                                        : [3, 3]
                                );
                            case 1:
                                return p.sent(), [3, 3];
                            case 2:
                                return this.push(e, t, o), c(a.Waiting), [2];
                            case 3:
                                return (
                                    (this._current = {path: e, options: t, params: o}),
                                    (r = this.getNodeFromCache(e)),
                                    cc.isValid(r)
                                        ? [3, 5]
                                        : (this.loadStartCallback && this.loadStartCallback(),
                                          [4, this.load(e, o.assetBundelName)])
                                );
                            case 4:
                                if (
                                    ((l = p.sent()),
                                    this.loadFinishCallback && this.loadFinishCallback(),
                                    !cc.isValid(l))
                                )
                                    return (
                                        cc.warn("[PopupManager]", "弹窗加载失败", e),
                                        (this._current = null),
                                        c(a.Failed),
                                        [2]
                                    );
                                (r = cc.instantiate(l)), (p.label = 5);
                            case 5:
                                return (u = r.getComponent(s.default))
                                    ? ((this._current.popup = u),
                                      (this._current.node = r),
                                      r.setParent(this.container || cc.Canvas.instance.node),
                                      (r.zIndex = cc.macro.MAX_ZINDEX - 1),
                                      (f = function f(t) {
                                          return n(d, void 0, void 0, function () {
                                              var n = this;
                                              return i(this, function (i) {
                                                  switch (i.label) {
                                                      case 0:
                                                          return t
                                                              ? [2]
                                                              : ((this.locked =
                                                                    this._suspended.length > 0 ||
                                                                    this._queue.length > 0),
                                                                this.recycle(e, r, o.mode),
                                                                (this._current = null),
                                                                c(a.Done),
                                                                [
                                                                    4,
                                                                    new Promise(function (e) {
                                                                        cc.Canvas.instance.scheduleOnce(e, n.interval);
                                                                    })
                                                                ]);
                                                      case 1:
                                                          return i.sent(), this.next(), [2];
                                                  }
                                              });
                                          });
                                      }),
                                      u.setFinishCallback(f),
                                      u.show(t),
                                      [2])
                                    : (cc.warn("[PopupManager]", "未找到弹窗组件", e),
                                      (this._current = null),
                                      c(a.Failed),
                                      [2]);
                        }
                    });
                });
            });
        }),
        (e.showNormalPrefab = function (e, t, o) {
            var r = this;
            return new Promise(function (c) {
                return n(r, void 0, void 0, function () {
                    var r,
                        l,
                        u,
                        f,
                        d = this;
                    return i(this, function (p) {
                        switch (p.label) {
                            case 0:
                                return (
                                    (o = this.parseParams(o)),
                                    (r = this.getNodeFromCache(e)),
                                    cc.isValid(r)
                                        ? [3, 2]
                                        : (this.loadStartCallback && this.loadStartCallback(),
                                          [4, this.load(e, o.assetBundelName)])
                                );
                            case 1:
                                if (
                                    ((l = p.sent()),
                                    this.loadFinishCallback && this.loadFinishCallback(),
                                    !cc.isValid(l))
                                )
                                    return (
                                        cc.warn("[PopupManager]", "弹窗加载失败", e),
                                        (this._current = null),
                                        c(a.Failed),
                                        [2]
                                    );
                                (r = cc.instantiate(l)), (p.label = 2);
                            case 2:
                                return (u = r.getComponent(s.default))
                                    ? (r.setParent(this.container || cc.Canvas.instance.node),
                                      (r.zIndex = cc.macro.MAX_ZINDEX - 1),
                                      (f = function f() {
                                          return n(d, void 0, void 0, function () {
                                              return i(this, function () {
                                                  return this.recycle(e, r, o.mode), c(a.Done), [2];
                                              });
                                          });
                                      }),
                                      u.setFinishCallback(f),
                                      u.show(t),
                                      [2])
                                    : (cc.warn("[PopupManager]", "未找到弹窗组件", e), c(a.Failed), [2]);
                        }
                    });
                });
            });
        }),
        (e.showPrompt = function (e, t, o) {
            var r = this;
            return (
                void 0 === t && (t = "prefabs/node_tips"),
                new Promise(function (c) {
                    return n(r, void 0, void 0, function () {
                        var r,
                            l,
                            u,
                            f,
                            d = this;
                        return i(this, function (p) {
                            switch (p.label) {
                                case 0:
                                    return (
                                        (o = this.parseParams(o)),
                                        (r = this.getNodeFromCache(t)),
                                        cc.isValid(r)
                                            ? [3, 2]
                                            : (this.loadStartCallback && this.loadStartCallback(),
                                              [4, this.load(t, o.assetBundelName)])
                                    );
                                case 1:
                                    if (
                                        ((l = p.sent()),
                                        this.loadFinishCallback && this.loadFinishCallback(),
                                        !cc.isValid(l))
                                    )
                                        return cc.warn("[PopupManager]", "弹窗加载失败", t), c(a.Failed), [2];
                                    (r = cc.instantiate(l)), (p.label = 2);
                                case 2:
                                    return (u = r.getComponent(s.default))
                                        ? (r.setParent(this.container || cc.Canvas.instance.node),
                                          (r.zIndex = cc.macro.MAX_ZINDEX),
                                          (f = function f() {
                                              return n(d, void 0, void 0, function () {
                                                  return i(this, function () {
                                                      return c(a.Done), [2];
                                                  });
                                              });
                                          }),
                                          u.setFinishCallback(f),
                                          u.show(e),
                                          [2])
                                        : (cc.warn("[PopupManager]", "未找到弹窗组件", t), c(a.Failed), [2]);
                            }
                        });
                    });
                })
            );
        }),
        (e.hide = function () {
            this._current && this._current.popup && this._current.popup.hide();
        }),
        (e.getNodeFromCache = function (e) {
            var t = this._nodeCache;
            if (t.has(e)) {
                var o = t.get(e);
                if (cc.isValid(o)) return o;
                t.delete(e);
            }
            var n = this._prefabCache;
            if (n.has(e)) {
                var i = n.get(e);
                if (cc.isValid(i)) return cc.instantiate(i);
                n.delete(e);
            }
            return null;
        }),
        (e.next = function () {
            if (!(this._current || (0 === this._suspended.length && 0 === this._queue.length))) {
                var e = null;
                if (
                    ((e = this._suspended.length > 0 ? this._suspended.shift() : this._queue.shift()),
                    (this.locked = !1),
                    cc.isValid(e.popup))
                )
                    return (this._current = e), void e.popup.show(e.options);
                this.show(e.path, e.options, e.params);
            }
        }),
        (e.push = function (e, t, o) {
            this._current || this.locked
                ? (this._queue.push({path: e, options: t, params: o}),
                  this._queue.sort(function (e, t) {
                      return e.params.priority - t.params.priority;
                  }))
                : this.show(e, t, o);
        }),
        (e.suspend = function () {
            return n(this, void 0, void 0, function () {
                var e;
                return i(this, function (t) {
                    switch (t.label) {
                        case 0:
                            return this._current
                                ? ((e = this._current), this._suspended.push(e), [4, e.popup.hide(!0)])
                                : [2];
                        case 1:
                            return t.sent(), (this._current = null), [2];
                    }
                });
            });
        }),
        (e.recycle = function (e, t, o) {
            switch (o) {
                case r.Once:
                    t.destroy(), this._nodeCache.delete(e), this.release(e);
                    break;
                case r.Normal:
                    t.destroy(), this._nodeCache.delete(e);
                    break;
                case r.Frequent:
                    t.removeFromParent(!1), this._nodeCache.set(e, t);
            }
        }),
        (e.load = function (e, t) {
            var o = this;
            return new Promise(function (n) {
                var i = o._prefabCache;
                if (i.has(e)) {
                    var r = i.get(e);
                    if (cc.isValid(r)) return void n(r);
                    i.delete(e);
                }
                if (t) {
                    var a = cc.assetManager.getBundle(t);
                    a
                        ? a.load(e, function (t, o) {
                              t ? n(null) : (i.set(e, o), o.addRef(), n(o));
                          })
                        : n(null);
                } else
                    cc.resources.load(e, function (t, o) {
                        t ? n(null) : (i.set(e, o), o.addRef(), n(o));
                    });
            });
        }),
        (e.release = function (e) {
            var t = this._nodeCache,
                o = t.get(e);
            o && (t.delete(e), cc.isValid(o) && o.destroy(), (o = null));
            var n = this._prefabCache,
                i = n.get(e);
            i && (n.delete(e), i.decRef(), (i = null));
        }),
        (e.parseParams = function (e) {
            return null == e
                ? new l()
                : "[object Object]" !== Object.prototype.toString.call(e)
                ? (cc.warn("[PopupManager]", "弹窗参数无效，使用默认参数"), new l())
                : (null == e.mode && (e.mode = r.Normal),
                  null == e.priority && (e.priority = 0),
                  null == e.immediately && (e.immediately = !1),
                  null == e.assetBundelName && (e.assetBundelName = ""),
                  e);
        }),
        (e._prefabCache = new Map()),
        (e._nodeCache = new Map()),
        (e._current = null),
        (e._queue = []),
        (e._suspended = []),
        (e.locked = !1),
        (e.container = null),
        (e.interval = 0.05),
        (e.loadStartCallback = null),
        (e.loadFinishCallback = null),
        e
    );
})();
o.default = c;
var l = function l() {
    (this.mode = r.Normal), (this.priority = 0), (this.immediately = !1), (this.assetBundelName = "");
};
o.PopupParams = l;
