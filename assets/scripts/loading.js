var e = require;
var t = module;
var o = exports;
var _n10,
    i =
        (this && this.__extends) ||
        ((_n10 = function n(e, t) {
            return (_n10 =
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
            _n10(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = e("AllGameConfigs"),
    s = e("Core"),
    c = e("ResLoaderMgr"),
    l = e("LoadBundleConfigs"),
    u = e("AllGameDatas"),
    f = e("LyConcealAdConfig"),
    // g = e("AqqqCommon"),
    // w = e("AqqqGameSound"),
    d = cc._decorator,
    p = d.ccclass,
    h = d.property;
(cc.macro.CLEANUP_IMAGE_CACHE = !1), (cc.dynamicAtlasManager.enabled = !0);
var _ = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        return (
            (t.rateProgress = null),
            (t.rateLabel = null),
            (t._step = 0),
            (t.m_Loaded_rate = 0),
            (t.m_loadStatistics = {}),
            (t.m_isDynamicAddRate = !1),
            (t.m_targetRate = 0),
            (t.m_nowRate = 0),
            (t.m_call = null),
            (t._allConfig = null),
            t
        );
    }
    return (
        i(t, e),
        (t.prototype.onLoad = function () {
            (this._step = 0), (this.m_Loaded_rate = 0), (this.m_nowRate = 0);
            // subGame.getLevel("LOVEBALLS",(levelCount)=>
            //                 {
            //                     g.default.currentLvlNum=levelCount;
            //                 })
            // g.default.currentLvlNum=1;
            // w.AqqqGameSound.init();
        }),
        (t.prototype.start = function () {
            this.setProgress(l.LoadBundleConfigs.LOAD_RATE.BEGIN, 1, 1),
                this.addLoadStep(),
                this.schedule(this.doTimeSchedule, l.LoadBundleConfigs.SCHEDULE_TIME);
        }),
        (t.prototype.onDisable = function () {
            this.unschedule(this.doTimeSchedule);
        }),
        (t.prototype.doTimeSchedule = function () {
            this.m_isDynamicAddRate &&
                ((this.m_nowRate += l.LoadBundleConfigs.SCHEDULE_COUNT),
                this.setProgressUI(this.m_nowRate),
                this.m_nowRate >= this.m_targetRate && "function" == typeof this.m_call && this.m_call());
        }),
        (t.prototype.addLoadStep = function () {
            switch ((this._step++, console.log("当前步骤为: ", this._step), this._step)) {
                case 1:
                    this.initDatas();
                    break;
                case 2:
                    this.loadFirstBundle();
                    break;
                case 3:
                    this.loadFirstScene();
                    break;
                case 4:
                    this.loadFirstFills();
                    break;
                case 5:
                    this.loadFirstDir();
                    break;
                case 6:
                    var e = this._allConfig.PRELOAD_FILLS;
                    console.log("场景",this._allConfig.BEGIN_SCENE);
                    cc.director.loadScene(this._allConfig.BEGIN_SCENE, function () {
                        c.ResLoader.initResLoader(e);
                    });
                    // cc.director.loadScene("aqqqGame");
            }
        }),
        (t.prototype.initDatas = function () {
            var e = this;
            s.Core.PlatformCtrl.init(function () {
                var t = "1" == s.Core.PlatformCtrl.obtainGameControlConf(f.LyConcealAdConfig.isHj);
                (u.AllGameDatas.IS_HJ = t),
                    (e._allConfig = t ? l.LoadBundleConfigs : a.LoadGameBundleConfigs),
                    e.addLoadStep(),
                    e.setProgress(e._allConfig.LOAD_RATE.Data, 1, 1);
            }),
                s.Core.AudioManager.init();
        }),
        (t.prototype.loadFirstBundle = function () {
            var e = this,
                t = this._allConfig.BEGIN_BUNDLES;
            if (0 != t.length) {
                var o = 0,
                    n = t.length,
                    i = t.map(function (t) {
                        return c.ResLoader.loadBundle(t, function () {
                            (o += 1), e.setProgress(e._allConfig.LOAD_RATE.Bundle, o, n);
                        });
                    });
                Promise.all(i).then(function () {
                    console.log("全部初始bundle加载成功"),
                        e.setProgress(e._allConfig.LOAD_RATE.Bundle, 1, 1, function () {
                            e.addLoadStep();
                        });
                });
            } else console.error("错误~~ 至少加载一个bundle");
        }),
        (t.prototype.loadFirstScene = function () {
            var e = this,
                t = {BUNDLE: this._allConfig.BEGIN_BUNDLE, TYPE: l.LOAD_TYPE.SCENE, PATH: this._allConfig.BEGIN_SCENE};
            c.ResLoader.preloadAnyFills(
                t,
                function (t, o) {
                    e.setProgress(e._allConfig.LOAD_RATE.Scene, t, o);
                },
                function () {
                    e.setProgress(e._allConfig.LOAD_RATE.Scene, 1, 1, function () {
                        e.addLoadStep();
                    });
                }
            );
        }),
        (t.prototype.loadFirstDir = function () {
            var e = this,
                t = this._allConfig.BEGIN_DIR;
            if (0 != t.length)
                for (
                    var o = 0,
                        n = function n(_n11) {
                            var r = t[_n11];
                            (i.m_loadStatistics[r.PATH] = {}),
                                c.ResLoader.preloadAnyFills(
                                    r,
                                    function (t, o) {
                                        (e.m_loadStatistics[r.PATH].cpt = t), (e.m_loadStatistics[r.PATH].total = o);
                                        var n = 0,
                                            i = 0;
                                        for (var a in e.m_loadStatistics) {
                                            var s = e.m_loadStatistics[a];
                                            (n += s.cpt), (i += s.total);
                                        }
                                        e.setProgress(e._allConfig.LOAD_RATE.DIR, n, i);
                                    },
                                    function () {
                                        (o += 1) == t.length &&
                                            e.setProgress(e._allConfig.LOAD_RATE.DIR, 1, 1, function () {
                                                e.addLoadStep();
                                            });
                                    }
                                );
                        },
                        i = this,
                        r = 0;
                    r < t.length;
                    r++
                ) {
                    n(r);
                }
            else
                this.setProgress(this._allConfig.LOAD_RATE.DIR, 1, 1, function () {
                    e.addLoadStep();
                });
        }),
        (t.prototype.loadFirstFills = function () {
            var e = this,
                t = this._allConfig.BEGIN_FILLS;
            if (0 != t.length)
                for (
                    var o = 0,
                        n = function n(_n12) {
                            var r = t[_n12];
                            (i.m_loadStatistics[r.PATH] = {}),
                                c.ResLoader.preloadAnyFills(
                                    r,
                                    function (t, o) {
                                        (e.m_loadStatistics[r.PATH].cpt = t), (e.m_loadStatistics[r.PATH].total = o);
                                        var n = 0,
                                            i = 0;
                                        for (var a in e.m_loadStatistics) {
                                            var s = e.m_loadStatistics[a];
                                            (n += s.cpt), (i += s.total);
                                        }
                                        e.setProgress(e._allConfig.LOAD_RATE.FILLS, n, i);
                                    },
                                    function () {
                                        (o += 1) == t.length &&
                                            e.setProgress(e._allConfig.LOAD_RATE.FILLS, 1, 1, function () {
                                                e.addLoadStep();
                                            });
                                    }
                                );
                        },
                        i = this,
                        r = 0;
                    r < t.length;
                    r++
                ) {
                    n(r);
                }
            else
                this.setProgress(this._allConfig.LOAD_RATE.FILLS, 1, 1, function () {
                    e.addLoadStep();
                });
        }),
        (t.prototype.setProgress = function (e, t, o, n) {
            var i = this,
                r = this.m_Loaded_rate,
                a = r + e;
            if (t == o)
                (this.m_call = function () {
                    i.setProgressUI(a),
                        (i.m_Loaded_rate = a),
                        (i.m_isDynamicAddRate = !1),
                        (i.m_targetRate = 0),
                        (i.m_call = null),
                        "function" == typeof n && n();
                }),
                    this.dynamicAddProgress(a);
            else {
                var s = r + e * (t / o);
                (s = s > a ? a : s), this.setProgressUI(s);
            }
        }),
        (t.prototype.dynamicAddProgress = function (e) {
            (e = e > 100 ? 100 : e), (this.m_targetRate = e), (this.m_isDynamicAddRate = !0);
        }),
        (t.prototype.setProgressUI = function (e) {
            (this.m_nowRate = e > this.m_nowRate ? e : this.m_nowRate),
                (this.m_nowRate = this.m_nowRate > 100 ? 100 : this.m_nowRate);
            var t = Math.floor(this.m_nowRate) / 100;
            (this.rateProgress.progress = t), (this.rateLabel.string = Math.floor(this.m_nowRate) + "%");
        }),
        r([h(cc.ProgressBar)], t.prototype, "rateProgress", void 0),
        r([h(cc.Label)], t.prototype, "rateLabel", void 0),
        r([p], t)
    );
})(cc.Component);
o.default = _;
