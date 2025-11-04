var t = require;
var e = module;
var o = exports;
var _r,
    n =
        (this && this.__extends) ||
        ((_r = function r(t, e) {
            return (_r =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (t, e) {
                        t.__proto__ = e;
                    }) ||
                function (t, e) {
                    for (var o in e) {
                        Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                    }
                })(t, e);
        }),
        function (t, e) {
            function o() {
                this.constructor = t;
            }
            _r(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (t, e, o, r) {
            var n,
                i = arguments.length,
                a = i < 3 ? e : null === r ? (r = Object.getOwnPropertyDescriptor(e, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(t, e, o, r);
            else
                for (var c = t.length - 1; c >= 0; c--) {
                    (n = t[c]) && (a = (i < 3 ? n(a) : i > 3 ? n(e, o, a) : n(e, o)) || a);
                }
            return i > 3 && a && Object.defineProperty(e, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = t("ResLoaderMgr"),
    c = t("AllGameDatas"),
    s = t("AllGameConfigs"),
    l = t("LoadBundleConfigs"),
    p = t("UIMgr"),
    f = cc._decorator,
    d = f.ccclass,
    u = f.property,
    h = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.rateProgress = null),
                (e.rateLabel = null),
                (e._step = 0),
                (e.m_Loaded_rate = 0),
                (e.m_loadStatistics = {}),
                (e.m_isDynamicAddRate = !1),
                (e.m_targetRate = 0),
                (e.m_nowRate = 0),
                (e.m_call = null),
                (e._loadConfig = null),
                (e._gameConfig = null),
                e
            );
        }
        return (
            n(e, t),
            (e.prototype.start = function () {}),
            (e.prototype.init = function (t) {
                var e = s.AllGameConfigs.getGameLoadConfigs(t.NAME);
                console.log("loadConfgi = ", e),
                    (this._loadConfig = e),
                    (this._gameConfig = t),
                    (this._step = 0),
                    (this.m_Loaded_rate = 0),
                    (this.m_nowRate = 0),
                    this.addLoadStep(),
                    this.schedule(this.doTimeSchedule, l.LoadBundleConfigs.SCHEDULE_TIME);
            }),
            (e.prototype.onDisable = function () {
                this.unschedule(this.doTimeSchedule);
            }),
            (e.prototype.doTimeSchedule = function () {
                this.m_isDynamicAddRate &&
                    ((this.m_nowRate += l.LoadBundleConfigs.SCHEDULE_COUNT),
                    this.setProgressUI(this.m_nowRate),
                    this.m_nowRate >= this.m_targetRate && "function" == typeof this.m_call && this.m_call());
            }),
            (e.prototype.addLoadStep = function () {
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
                        var t = this._gameConfig.NAME,
                            e = this._loadConfig.PRELOAD_FILLS;
                        cc.director.loadScene(this._loadConfig.BEGIN_SCENE.PATH, function () {
                            c.AllGameDatas.addEnterGameCount(t), a.ResLoader.pushResLoader(e);
                        });
                }
            }),
            (e.prototype.initDatas = function () {
                var t = this;
                this.setProgress(s.AllGameConfigs.LOAD_RATE.Data, 1, 1, function () {
                    t.addLoadStep();
                });
            }),
            (e.prototype.loadFirstBundle = function () {
                var t = this,
                    e = this._loadConfig.BEGIN_BUNDLES;
                if (0 != e.length) {
                    var o = 0,
                        r = e.length,
                        n = e.map(function (e) {
                            return a.ResLoader.loadBundle(e, function () {
                                console.log("初始bundle 加载成功 ", e),
                                    (o += 1),
                                    t.setProgress(s.AllGameConfigs.LOAD_RATE.Bundle, o, r);
                            });
                        });
                    Promise.all(n).then(function () {
                        console.log("全部初始bundle加载成功"),
                            t.setProgress(s.AllGameConfigs.LOAD_RATE.Bundle, 1, 1, function () {
                                t.addLoadStep();
                            });
                    });
                } else console.error("错误~~ 至少加载一个bundle");
            }),
            (e.prototype.loadFirstScene = function () {
                var t = this;
                a.ResLoader.preloadAnyFills(
                    this._loadConfig.BEGIN_SCENE,
                    function (e, o) {
                        t.setProgress(s.AllGameConfigs.LOAD_RATE.Scene, e, o);
                    },
                    function () {
                        console.log("加载完成"),
                            t.setProgress(s.AllGameConfigs.LOAD_RATE.Scene, 1, 1, function () {
                                t.addLoadStep();
                            });
                    }
                );
            }),
            (e.prototype.loadFirstDir = function () {
                var t = this,
                    e = this._loadConfig.BEGIN_DIR;
                if (0 != e.length)
                    for (
                        var o = 0,
                            r = function r(_r2) {
                                var i = e[_r2];
                                (n.m_loadStatistics[i.PATH] = {}),
                                    a.ResLoader.preloadAnyFills(
                                        i,
                                        function (e, o) {
                                            (t.m_loadStatistics[i.PATH].cpt = e),
                                                (t.m_loadStatistics[i.PATH].total = o);
                                            var r = 0,
                                                n = 0;
                                            for (var a in t.m_loadStatistics) {
                                                var c = t.m_loadStatistics[a];
                                                (r += c.cpt), (n += c.total);
                                            }
                                            t.setProgress(s.AllGameConfigs.LOAD_RATE.DIR, r, n);
                                        },
                                        function () {
                                            (o += 1) == e.length &&
                                                t.setProgress(s.AllGameConfigs.LOAD_RATE.DIR, 1, 1, function () {
                                                    t.addLoadStep();
                                                });
                                        }
                                    );
                            },
                            n = this,
                            i = 0;
                        i < e.length;
                        i++
                    ) {
                        r(i);
                    }
                else
                    this.setProgress(s.AllGameConfigs.LOAD_RATE.DIR, 1, 1, function () {
                        t.addLoadStep();
                    });
            }),
            (e.prototype.loadFirstFills = function () {
                var t = this,
                    e = this._loadConfig.BEGIN_FILLS;
                if (0 != e.length)
                    for (
                        var o = 0,
                            r = function r(_r3) {
                                var i = e[_r3];
                                (n.m_loadStatistics[i.PATH] = {}),
                                    a.ResLoader.preloadAnyFills(
                                        i,
                                        function (e, o) {
                                            (t.m_loadStatistics[i.PATH].cpt = e),
                                                (t.m_loadStatistics[i.PATH].total = o);
                                            var r = 0,
                                                n = 0;
                                            for (var a in t.m_loadStatistics) {
                                                var c = t.m_loadStatistics[a];
                                                (r += c.cpt), (n += c.total);
                                            }
                                            t.setProgress(s.AllGameConfigs.LOAD_RATE.FILLS, r, n);
                                        },
                                        function () {
                                            (o += 1) == e.length &&
                                                t.setProgress(s.AllGameConfigs.LOAD_RATE.FILLS, 1, 1, function () {
                                                    t.addLoadStep();
                                                });
                                        }
                                    );
                            },
                            n = this,
                            i = 0;
                        i < e.length;
                        i++
                    ) {
                        r(i);
                    }
                else
                    this.setProgress(s.AllGameConfigs.LOAD_RATE.FILLS, 1, 1, function () {
                        t.addLoadStep();
                    });
            }),
            (e.prototype.setProgress = function (t, e, o, r) {
                var n = this,
                    i = this.m_Loaded_rate,
                    a = i + t;
                if (e == o)
                    (this.m_call = function () {
                        n.setProgressUI(a),
                            (n.m_Loaded_rate = a),
                            (n.m_isDynamicAddRate = !1),
                            (n.m_targetRate = 0),
                            (n.m_call = null),
                            "function" == typeof r && r();
                    }),
                        this.dynamicAddProgress(a);
                else {
                    var c = i + t * (e / o);
                    (c = c > a ? a : c), this.setProgressUI(c);
                }
            }),
            (e.prototype.dynamicAddProgress = function (t) {
                (t = t > 100 ? 100 : t), (this.m_targetRate = t), (this.m_isDynamicAddRate = !0);
            }),
            (e.prototype.setProgressUI = function (t) {
                (this.m_nowRate = t > this.m_nowRate ? t : this.m_nowRate),
                    (this.m_nowRate = this.m_nowRate > 100 ? 100 : this.m_nowRate);
                var e = Math.floor(this.m_nowRate) / 100;
                (this.rateProgress.progress = e), (this.rateLabel.string = Math.floor(this.m_nowRate) + "%");
            }),
            i([u(cc.ProgressBar)], e.prototype, "rateProgress", void 0),
            i([u(cc.Label)], e.prototype, "rateLabel", void 0),
            i([d], e)
        );
    })(p.UICtrl);
o.default = h;
