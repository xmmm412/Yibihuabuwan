var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.ResLoader = void 0);
var n = e("LoadBundleConfigs"),
    i = cc.Enum({NONE: 0, READY: 1, LOADING: 2, ALREADY: 3}),
    r = (function () {
        function e() {}
        return (
            (e.initResLoader = function (e) {
                (this._readyLoadArray = e.concat()), this.preloadSome();
            }),
            (e.pushResLoader = function (e) {
                for (var t = e.length - 1; t >= 0; t--) {
                    var o = e[t];
                    this.changePreloadOrder(o);
                }
                this.preloadSome();
            }),
            (e.getOnceTaskLoadStatu = function (e) {
                var t = e.BUNDLE + e.PATH;
                if ((i.NONE, this._alreadyLoadArray.get(t))) return {ret: i.ALREADY, index: -1};
                var o = this.getPreloadTaskinIndexOfArray(e, this._nowLoadArray);
                return o > -1
                    ? {ret: i.LOADING, index: o}
                    : (o = this.getPreloadTaskinIndexOfArray(e, this._readyLoadArray)) > -1
                    ? {ret: i.READY, index: o}
                    : {ret: i.NONE, index: -1};
            }),
            (e.preloadSome = function () {
                var e = this;
                if (0 == this._readyLoadArray.length) return !1;
                if (this._nowLoadArray.length == this._maxLoadingBundleCount) return !1;
                for (
                    var t = function t() {
                            var t = o._readyLoadArray.shift();
                            if (!t) return "break";
                            var i = t.BUNDLE,
                                r = t.PATH,
                                a = t.TYPE,
                                s = t.CALL,
                                c = i + r,
                                l = function l(o) {
                                    void 0 === o && (o = !0),
                                        console.log("preloadSome " + a + " loadSuccess -> " + i),
                                        "function" == typeof s && s(),
                                        (s = null);
                                    var n = e.getPreloadTaskinIndexOfArray(t, e._nowLoadArray);
                                    o && n > -1 && e._nowLoadArray.splice(n), (t = null), e.preloadSome();
                                };
                            if (o._alreadyLoadArray.get(c)) return console.log("已经下载 : ", c), l(!1), "continue";
                            (o._nowLoadArray[o._nowLoadArray.length] = t),
                                a == n.LOAD_TYPE.BUNDLE
                                    ? o.loadBundle(i).then(function () {
                                          l(!0);
                                      })
                                    : o.preloadAnyFills(t, null, function () {
                                          e._alreadyLoadArray.get(c)
                                              ? (e._alreadyLoadArray[c] = "true")
                                              : e._alreadyLoadArray.set(c, "true"),
                                              l(!0);
                                      });
                        },
                        o = this;
                    this._nowLoadArray.length < this._maxLoadingBundleCount &&
                    this._readyLoadArray.length > 0 &&
                    "break" !== t();

                ) {}
                return !0;
            }),
            (e.changePreloadOrder = function (e) {
                var t = this.getOnceTaskLoadStatu(e),
                    o = t.ret,
                    n = t.index;
                if (o == i.NONE) this._readyLoadArray.unshift(e);
                else if (o == i.READY)
                    for (var r = n; r > 0; r--) {
                        var a = this._readyLoadArray[r];
                        (this._readyLoadArray[r] = this._readyLoadArray[r - 1]), (this._readyLoadArray[r - 1] = a);
                    }
            }),
            (e.preloadAnyFills = function (e, t, o) {
                var i = e.BUNDLE,
                    r = e.TYPE,
                    a = e.PATH;
                if (i) {
                    var s = cc.assetManager.getBundle(i);
                    if (s) {
                        var c = function c(e, o) {
                                "function" == typeof t && t(e, o);
                            },
                            l = function l(e) {
                                e ? cc.log("preloadAnyFills error, name-->" + a) : "function" == typeof o && o();
                            };
                        r == n.LOAD_TYPE.SCENE
                            ? s.preloadScene(a, null, c, l)
                            : r == n.LOAD_TYPE.DIR
                            ? s.preloadDir(a, null, c, l)
                            : r == n.LOAD_TYPE.PREFAB && s.preload(a, null, c, l);
                    } else cc.error("preloadAnyFills assetBundel 不存在", i);
                } else cc.error("preloadAnyFills assetBundelName 名字有误", i);
            }),
            (e.getPreloadTaskinIndexOfArray = function (e, t) {
                for (var o = -1, n = e.BUNDLE + e.PATH, i = 0; i < t.length; i++) {
                    var r = t[i];
                    if (n == r.BUNDLE + r.PATH) {
                        o = i;
                        break;
                    }
                }
                return o;
            }),
            (e.loadBundle = function (e, t) {
                var o = this;
                return (
                    void 0 === t && (t = null),
                    new Promise(function (n, i) {
                        cc.assetManager.loadBundle(e, function (r) {
                            if (r) return console.error("load assetBundle error, name-->" + e), void i(e);
                            console.log("【load assetBundle success, name => " + e + "】"),
                                o._alreadyLoadArray.get(e) || o._alreadyLoadArray.set(e, "true"),
                                "function" == typeof t && t(e),
                                n(e);
                        });
                    })
                );
            }),
            (e.preload = function (e, t, o, n) {
                var i = {BUNDLE: e, TYPE: n, PATH: t, CALL: o};
                this.changePreloadOrder(i), this.preloadSome();
            }),
            (e.load = function (e, t, o, n) {
                var i = this;
                if (e) {
                    var r = e + t,
                        a = this._resCache.get(r);
                    if (a) o && o(a);
                    else {
                        var s = cc.assetManager.getBundle(e);
                        s
                            ? n
                                ? s.load(t, n, function (e, n) {
                                      e ? cc.error("加载出错1111", t) : (i._resCache.set(r, n), o && o(n));
                                  })
                                : s.load(t, function (e, n) {
                                      e ? cc.error("加载出错2222", t) : (o && o(n), i._resCache.set(r, n));
                                  })
                            : (cc.log("assetBundel 不存在", e),
                              this.loadBundle(e).then(function () {
                                  i.load(e, t, o, n);
                              }));
                    }
                } else cc.error("assetBundelName 名字有误", e);
            }),
            (e.loadImgRes = function (t, o, n, i, r, a) {
                void 0 === i && (i = null),
                    void 0 === r && (r = !0),
                    void 0 === a && (a = cc.SpriteFrame),
                    e.load(
                        t,
                        o,
                        function (e) {
                            if (cc.isValid(n.node)) {
                                if (
                                    (a == cc.SpriteFrame
                                        ? (n.spriteFrame = e)
                                        : (n.spriteFrame = new cc.SpriteFrame(e)),
                                    (n.node.active = !!r),
                                    n instanceof cc.Mask)
                                ) {
                                    var t = e.getRect();
                                    n.node.setContentSize(t.width, t.height);
                                }
                                i &&
                                    (i.m_loadedResArr || (i.m_loadedResArr = []), e.addRef(), i.m_loadedResArr.push(e));
                            }
                        },
                        a
                    );
            }),
            (e.releaseRes = function () {}),
            (e.releaseBundle = function (e) {
                var t = this,
                    o = cc.assetManager.getBundle(e);
                if (o) {
                    for (var n = this._readyLoadArray.length - 1; n >= 0; n--) {
                        this._readyLoadArray[n].BUNDLE == e && this._readyLoadArray.splice(n);
                    }
                    this._alreadyLoadArray.forEach(function (o, n) {
                        n.startsWith(e) &&
                            n != e &&
                            (console.log("删除了指定元素: ", n), t._alreadyLoadArray.delete(n));
                    }),
                        this._resCache.forEach(function (n, i) {
                            if (i.startsWith(e)) {
                                var r = new RegExp(e),
                                    a = i.replace(r, "");
                                console.log("释放了指定元素: ", a), o.release(a), t._resCache.delete(i);
                            }
                        });
                }
            }),
            (e.releaseMoreBundles = function (e) {
                for (var t = 0; t < e.length; t++) {
                    this.releaseBundle(e[t]);
                }
            }),
            (e.releaseTargetRes = function () {}),
            (e._maxLoadingBundleCount = 3),
            (e._nowLoadArray = []),
            (e._readyLoadArray = []),
            (e._alreadyLoadArray = new Map()),
            (e._resCache = new Map()),
            e
        );
    })();
o.ResLoader = r;
