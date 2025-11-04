var e = require;
var t = module;
var o = exports;
var _n,
    r =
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
    i =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var r,
                i = arguments.length,
                a = i < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var c = e.length - 1; c >= 0; c--) {
                    (r = e[c]) && (a = (i < 3 ? r(a) : i > 3 ? r(t, o, a) : r(t, o)) || a);
                }
            return i > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("OyhcrCore"),
    c = e("oyhcrGameDefine"),
    l = e("OyhcrUserInfo"),
    s = e("oyhcrChanllengePanel"),
    p = e("Core"),
    d = e("AllGameConfigs"),
    f = e("PopupBase"),
    u = e("PopupManager"),
    h = e("ResLoaderMgr"),
    m = e("LyConcealAdConfig"),
    g = e("PlaformConfig"),
    v = cc._decorator,
    _ = v.ccclass,
    C = v.property,
    y = {
        7: -320,
        13: -240,
        15: -120,
        17: -120,
        20: -100,
        21: -100,
        24: -200,
        29: 60,
        30: -120,
        32: 1,
        35: 120,
        37: 1,
        39: -120,
        40: 60,
        44: -240,
        47: -300,
        53: -160,
        55: -400,
        77: -240,
        75: -300,
        80: -120,
        81: -160,
        83: -120,
        88: -120,
        90: -140,
        92: -160,
        96: -160
    },
    P = {36: 0.75, 42: 0.85, 53: 0.7},
    w = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.nodeContent = null),
                (t.nodeMask = null),
                (t.adNativeNode = null),
                (t.tog_videoSwitch = null),
                (t.node_sp = null),
                (t.next_btn = null),
                (t.m_options = null),
                (t._is_overmisstouch = !1),
                (t.animDuration = 0),
                (t.chanllengePanel = null),
                t
            );
        }
        return (
            r(t, e),
            (t.prototype.onLoad = function () {
                this.registerEvent(),
                    (this.nodeContent.getChildByName("btnNode").getChildByName("btn_theNextLevel").y =
                        p.Core.PlatformCtrl.getPlatformType() == g.PLATFORM.WeChatGame ? -117 : 192);
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (t.prototype.registerEvent = function () {
                a.default.EventManager.on("GameResult_closeView", this.closeView, this);
            }),
            (t.prototype.unregisterEvent = function () {
                a.default.EventManager.off("GameResult_closeView", this.closeView, this);
            }),
            (t.prototype.init = function (e) {
                l.default.PLAY_COUNTS_NEW_PRODUCT++,
                    (this.m_options = e),
                    l.default.updateLevel(),
                    this.showGameLvScreenshot(),
                    (c.GameInfo.isInResult = !0),
                    p.Core.PlatformCtrl.openConcealAd(m.LyConcealAdConfig.enter_end_oyhcr),
                    (this._is_overmisstouch = !0),
                    (l.default.TOG_VIDEO_SWITCH = !l.default.TOG_VIDEO_SWITCH),
                    (this.tog_videoSwitch.isChecked = l.default.TOG_VIDEO_SWITCH),
                    (this.node_sp.active = this.tog_videoSwitch.isChecked);
            }),
            (t.prototype.showGameLvScreenshot = function () {
                var e = this;
                cc.Tween.stopAllByTarget(c.GameInfo.gameLVNode),
                    (this.nodeMask.scale = 1),
                    (this.nodeMask.angle = 0),
                    (this.nodeMask.position = cc.v3(0, 50));
                var t = c.GameInfo.gameLVNode.getChildByName("ret");
                t || (t = c.GameInfo.gameLVNode), (t.parent = this.nodeMask), (this.nodeMask.opacity = 255);
                var o = -60,
                    n = l.default.CUR_SELECT_LEVEL - 1;
                console.log(n),
                    y[n] && (o = y[n]),
                    P[n] && (t.scale = P[n]),
                    (t.position = cc.v3(0, o)),
                    t.setSiblingIndex(0),
                    cc
                        .tween(this.nodeMask)
                        .to(0.5, {scale: 0.76, position: cc.v3(5, 490)}, {easing: "sineOut"})
                        .call(function () {
                            e.nodeMask.opacity = 255;
                        })
                        .start();
            }),
            (t.prototype.showChallenge = function () {
                var e = this,
                    t = function t(_t) {
                        _t || l.default.updateLevel(),
                            e.closeView(),
                            a.default.EventManager.emit("GameView_initLevelInfo");
                    };
                if (this.chanllengePanel)
                    return (
                        this.chanllengePanel.getComponent(s.oyhcrChanllengePanel).init(t),
                        void (this.chanllengePanel.active = !0)
                    );
                var o = c.PrefabPath.CHANLLENGE;
                h.ResLoader.load(
                    d.OYHCR_BUNDLE_NAMES.TIPS,
                    o,
                    function (o) {
                        var n = cc.instantiate(o);
                        (n.parent = e.node),
                            (e.chanllengePanel = n),
                            e.chanllengePanel.getComponent(s.oyhcrChanllengePanel).init(t),
                            (e.chanllengePanel.active = !0);
                    },
                    cc.Prefab
                );
            }),
            (t.prototype.onClickLevelMap = function () {
                p.Core.PlatformCtrl.openConcealAd(m.LyConcealAdConfig.click_selLv_oyhcr),
                    a.default.PopupManager.showNormalPrefab(c.PrefabPath.LEVEL_MAP, null, {
                        mode: u.PopupCacheMode.Normal,
                        assetBundelName: d.OYHCR_BUNDLE_NAMES.LEVELMAP
                    });
            }),
            (t.prototype.onClickClose = function () {
                this.tog_videoSwitch.isChecked, this.closeView(), a.default.EventManager.emit("GameView_backHome");
            }),
            (t.prototype.onClickNext = function () {
                var e = this;
                this.tog_videoSwitch.isChecked
                    ? p.Core.PlatformCtrl.openConcealAd(
                          m.LyConcealAdConfig.all_video,
                          function (t) {
                              t
                                  ? (l.default.TIP_NUM++,
                                    a.default.PopupManager.showNormalPrefab(
                                        c.PrefabPath.NODe_TIPS,
                                        {content: "获得提示+1"},
                                        {
                                            mode: a.default.PopupCacheMode.Once,
                                            assetBundelName: d.OYHCR_BUNDLE_NAMES.TIPS
                                        }
                                    ),
                                    l.default.saveTipNum(),
                                    e.theNextLevel())
                                  : e.theNextLevel();
                          },
                          function () {
                              e.theNextLevel();
                          }
                      )
                    : this._is_overmisstouch
                    ? this.theNextLevel()
                    : p.Core.PlatformCtrl.UpBanner(function () {
                          e._is_overmisstouch = !0;
                      });
            }),
            (t.prototype.theNextLevel = function () {
                var e = l.default.CUR_SELECT_LEVEL;
                l.default.judgeChellengeLevel(e)
                    ? this.showChallenge()
                    : (this.closeView(), a.default.EventManager.emit("GameView_initLevelInfo"));
            }),
            (t.prototype.click_check = function () {}),
            (t.prototype.closeView = function () {
                this.hide(), a.default.EventManager.emit("GameView_reSetView");
            }),
            i([C(cc.Node)], t.prototype, "nodeContent", void 0),
            i([C(cc.Node)], t.prototype, "nodeMask", void 0),
            i([C(cc.Node)], t.prototype, "adNativeNode", void 0),
            i([C(cc.Toggle)], t.prototype, "tog_videoSwitch", void 0),
            i([C({type: cc.Node, tooltip: "视频图标"})], t.prototype, "node_sp", void 0),
            i([C(cc.Node)], t.prototype, "next_btn", void 0),
            i([_], t)
        );
    })(f.default);
o.default = w;
