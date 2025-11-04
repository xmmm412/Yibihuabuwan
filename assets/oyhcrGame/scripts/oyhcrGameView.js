var t = require;
var e = module;
var o = exports;
var _n17,
    i =
        (this && this.__extends) ||
        ((_n17 = function n(t, e) {
            return (_n17 =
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
            _n17(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (t, e, o, n) {
            var i,
                c = arguments.length,
                r = c < 3 ? e : null === n ? (n = Object.getOwnPropertyDescriptor(e, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                r = Reflect.decorate(t, e, o, n);
            else
                for (var s = t.length - 1; s >= 0; s--) {
                    (i = t[s]) && (r = (c < 3 ? i(r) : c > 3 ? i(e, o, r) : i(e, o)) || r);
                }
            return c > 3 && r && Object.defineProperty(e, o, r), r;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var r = t("OyhcrCore"),
    s = t("oyhcrGameDefine"),
    a = t("OyhcrGameConfig"),
    p = t("OyhcrUserInfo"),
    h = t("Core"),
    l = t("AllGameConfigs"),
    u = t("PopupManager"),
    d = t("LyConcealAdConfig"),
    f = cc._decorator,
    y = f.ccclass,
    v = f.property,
    m = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.maskNode = null),
                (e.nodeTouchPanel = null),
                (e.nodeTips = null),
                (e.nodeSkip = null),
                (e.lbLevelNum = null),
                (e.nodeContent = null),
                (e.clickAudio = null),
                (e.lab_num = null),
                (e.node_video = null),
                (e.m_lvScript = null),
                (e._aotudm_tims = null),
                (e.gameTipsPanel = null),
                (e.lvIsVideoShowAd = !1),
                e
            );
        }
        return (
            i(e, t),
            (e.prototype.onLoad = function () {
                this.registerEvent(),
                    this.initData(),
                    this.initView(),
                    h.Core.PlatformCtrl.closeBanner(),
                    (s.GameInfo.CurrentSceneName = s.GameSceneNames.Game);
            }),
            (e.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (e.prototype.registerEvent = function () {
                r.default.EventManager.on("GameView_initLevelInfo", this.initLevelInfo, this),
                    r.default.EventManager.on("GameView_backHome", this.backHome, this),
                    r.default.EventManager.on("GameView_reSetView", this.reSetView, this),
                    r.default.EventManager.on("GameView_gameEnd", this.gameEnd, this),
                    r.default.EventManager.on("GameView_GameRestart", this.reStartGame, this);
            }),
            (e.prototype.unregisterEvent = function () {
                r.default.EventManager.off("GameView_initLevelInfo", this.initLevelInfo, this),
                    r.default.EventManager.off("GameView_backHome", this.backHome, this),
                    r.default.EventManager.off("GameView_reSetView", this.reSetView, this),
                    r.default.EventManager.off("GameView_gameEnd", this.gameEnd, this),
                    r.default.EventManager.off("GameView_GameRestart", this.reStartGame, this);
            }),
            (e.prototype.initData = function () {}),
            (e.prototype.initView = function () {
                this.showFadeAni(null, !0),
                    (this.nodeTouchPanel.active = !1),
                    this.initLevelInfo(),
                    (this.nodeSkip.getChildByName("video").active = h.Core.PlatformCtrl.checkIsVideo(
                        d.LyConcealAdConfig.all_video
                    )),
                    (this.nodeTips.getChildByName("video").active = h.Core.PlatformCtrl.checkIsVideo(
                        d.LyConcealAdConfig.all_video
                    )),
                    (this.node_video.active = p.default.TIP_NUM <= 0),
                    (this.lab_num.node.active = p.default.TIP_NUM > 0),
                    (this.lab_num.string = p.default.TIP_NUM + ""),
                    this.gameTipsPanel && (this.gameTipsPanel.active = !1);
            }),
            (e.prototype.reSetView = function () {
                (this.m_lvScript = null),
                    (this.nodeTips.active = !0),
                    this.nodeContent.destroyAllChildren(),
                    s.GameInfo.reSet(),
                    this.gameTipsPanel && (this.gameTipsPanel.active = !1),
                    a.default.isShowTipsPanel &&
                        ((this.m_showTipPanelTime = 0),
                        this.unschedule(this.updateTime),
                        this.schedule(this.updateTime, 1));
            }),
            (e.prototype.initLevelInfo = function () {
                var t = this;
                (this.lvIsVideoShowAd = !1),
                    this.reSetView(),
                    (this.node_video.active = p.default.TIP_NUM <= 0),
                    (this.lab_num.node.active = p.default.TIP_NUM > 0),
                    (this.lab_num.string = p.default.TIP_NUM + ""),
                    p.default.updateUserCurInLevel(),
                    (this.lbLevelNum.string = "" + p.default.CUR_SELECT_LEVEL);
                var e = "lv/node_lv" + p.default.CUR_SELECT_LEVEL,
                    o = l.OYHCR_BUNDLE_NAMES.LV1;
                p.default.CUR_SELECT_LEVEL > 50 && (o = l.OYHCR_BUNDLE_NAMES.LV2),
                    h.Core.ResLoader.load(o, e, function (e) {
                        var o = cc.instantiate(e);
                        t.nodeContent.addChild(o),
                            (t.m_lvScript = o.getComponent("oyhcrGameLvBase")),
                            (s.GameInfo.gameLVNode = o),
                            p.default.CUR_SELECT_LEVEL <= 3 && ((t.nodeTips.active = !1), t.m_lvScript.showGuide());
                    }),
                    (r.default._FIRST_GAMEBG_MUSIC += 1),
                    r.default._FIRST_GAMEBG_MUSIC > 3 && (r.default._FIRST_GAMEBG_MUSIC = 1),
                    r.default.AudioManager.playLocalMusic(
                        l.OYHCR_BUNDLE_NAMES.COMMON,
                        "audio/gameBg" + r.default._FIRST_GAMEBG_MUSIC
                    );
            }),
            (e.prototype.onClickBack = function () {
                r.default.AudioManager.playEffect(this.clickAudio),
                    s.GameInfo.isGameOver ||
                        (this.lvIsVideoShowAd,
                        this.showFadeAni(function () {
                            r.default.SceneManager.go("oyhcrHomeScene", null);
                        }));
            }),
            (e.prototype.onClickSkip = function () {
                if ((r.default.AudioManager.playEffect(this.clickAudio), !s.GameInfo.isGameOver)) {
                    var t = this;
                    h.Core.PlatformCtrl.openConcealAd(
                        d.LyConcealAdConfig.all_video,
                        function (e) {
                            if (e) {
                                h.Core.PlatformCtrl.ordinaryEvent("v_Prop_extra");
                                var o = p.default.CUR_SHOW_LEVEL + 1;
                                o < a.default.MAX_LEVEL && p.default.judgeChellengeLevel(o)
                                    ? (p.default.updateLevel(), p.default.updateLevel())
                                    : p.default.updateLevel(),
                                    t.initLevelInfo();
                            } else h.Core.LyUtils.showToast("观看完视频才能获得奖励");
                        },
                        function () {
                            h.Core.LyUtils.showToast("暂无广告");
                        }
                    );
                }
            }),
            (e.prototype.onClickTips = function () {
                if ((r.default.AudioManager.playEffect(this.clickAudio), !s.GameInfo.isGameOver)) {
                    var t = this;
                    p.default.TIP_NUM > 0
                        ? (p.default.TIP_NUM--,
                          p.default.saveTipNum(),
                          (t.nodeTips.active = !1),
                          t.m_lvScript.showGuide())
                        : h.Core.PlatformCtrl.openConcealAd(
                              d.LyConcealAdConfig.all_video,
                              function (e) {
                                  (t.lvIsVideoShowAd = !0),
                                      e
                                          ? (h.Core.PlatformCtrl.ordinaryEvent("v_Prop_extra"),
                                            (t.nodeTips.active = !1),
                                            t.m_lvScript.showGuide())
                                          : h.Core.LyUtils.showToast("观看完视频才能获得奖励");
                              },
                              function () {
                                  h.Core.LyUtils.showToast("暂无广告");
                              }
                          );
                }
            }),
            (e.prototype.backHome = function () {
                r.default.AudioManager.playEffect(this.clickAudio),
                    s.GameInfo.isGameOver ||
                        ((this.nodeTouchPanel.active = !0), this.loadHomeScene(), p.default.checkCurrLevel());
            }),
            (e.prototype.loadHomeScene = function () {
                this.showFadeAni(
                    function () {
                        r.default.AudioManager.stopAll(), this.clearGameScene(), r.default.SceneManager.back(null);
                    }.bind(this)
                );
            }),
            (e.prototype.clearGameScene = function () {
                s.GameInfo.reSet();
            }),
            (e.prototype.showFadeAni = function (t, e) {
                cc.isValid(this.maskNode) &&
                    ((this.maskNode.active = !0),
                    e
                        ? r.default.EventManager.emit("mask_enterAni", t)
                        : r.default.EventManager.emit("mask_outAni", t));
            }),
            (e.prototype.reStartGame = function () {
                this.initView();
            }),
            (e.prototype.gameEnd = function () {
                this.stopTime();
            }),
            (e.prototype.stopTime = function () {
                this.unschedule(this.updateTime);
            }),
            (e.prototype.resumeTime = function () {
                this.unschedule(this.updateTime), this.schedule(this.updateTime, 1);
            }),
            (e.prototype.updateTime = function () {
                (this.m_showTipPanelTime += 1),
                    this.m_showTipPanelTime >= a.default.showTipsPanelDelay &&
                        ((this.m_showTipPanelTime = 0), this.showGameTipsPanel());
            }),
            (e.prototype.showGameTipsPanel = function () {
                var t = this;
                if (0 != a.default.isShowTipsPanel || !this.nodeTips.active) {
                    var e = function e(_e) {
                        _e
                            ? (h.Core.PlatformCtrl.ordinaryEvent("v_Prop_extra"),
                              (t.nodeTips.active = !1),
                              t.m_lvScript.showGuide(),
                              t.stopTime())
                            : t.resumeTime();
                    };
                    if ((this.stopTime(), this.gameTipsPanel))
                        return (
                            this.gameTipsPanel.getComponent("oyhcrGameTipsPanel").init(e),
                            void (this.gameTipsPanel.active = !0)
                        );
                    var o = s.PrefabPath.TIPS_PANEL;
                    h.Core.ResLoader.load(
                        l.OYHCR_BUNDLE_NAMES.TIPS,
                        o,
                        function (o) {
                            var n = cc.instantiate(o);
                            (n.parent = t.node),
                                (t.gameTipsPanel = n),
                                t.gameTipsPanel.getComponent("oyhcrGameTipsPanel").init(e),
                                (t.gameTipsPanel.active = !0);
                        },
                        cc.Prefab
                    );
                }
            }),
            (e.prototype.onClickLevelMaps = function () {
                h.Core.PlatformCtrl.openConcealAd(d.LyConcealAdConfig.click_selLv_oyhcr),
                    r.default.PopupManager.showNormalPrefab(s.PrefabPath.LEVEL_MAP, null, {
                        mode: u.PopupCacheMode.Normal,
                        assetBundelName: l.OYHCR_BUNDLE_NAMES.LEVELMAP
                    });
            }),
            c([v(cc.Node)], e.prototype, "maskNode", void 0),
            c([v(cc.Node)], e.prototype, "nodeTouchPanel", void 0),
            c([v(cc.Node)], e.prototype, "nodeTips", void 0),
            c([v(cc.Node)], e.prototype, "nodeSkip", void 0),
            c([v(cc.Label)], e.prototype, "lbLevelNum", void 0),
            c([v(cc.Node)], e.prototype, "nodeContent", void 0),
            c([v(cc.AudioClip)], e.prototype, "clickAudio", void 0),
            c([v({type: cc.Label, tooltip: "次数"})], e.prototype, "lab_num", void 0),
            c([v({type: cc.Node, tooltip: "视频"})], e.prototype, "node_video", void 0),
            c([y], e)
        );
    })(cc.Component);
o.default = m;
