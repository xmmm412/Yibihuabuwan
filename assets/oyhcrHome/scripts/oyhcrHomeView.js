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
    l = e("OyhcrGameVar"),
    s = e("OyhcrAdConfig"),
    f = e("OyhcrGameConfig"),
    p = e("OyhcrUserInfo"),
    u = e("Core"),
    d = e("AllGameConfigs"),
    m = e("AllGameDatas"),
    h = e("PlaformConfig"),
    C = e("LyConcealAdConfig"),
    y = cc._decorator,
    g = y.ccclass,
    _ = y.property,
    A = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.maskNode = null),
                (t.lbLevel = null),
                (t.lbLevel2 = null),
                (t.clickAudio = null),
                (t.hallBGM = null),
                (t.exitButton = null),
                (t.logoSp = null),
                (t.logoSpframe = null),
                (t._aotudm_tims = null),
                t
            );
        }
        return (
            r(t, e),
            (t.prototype.onLoad = function () {
                p.default.init(),
                    this.initChallengeConfig(),
                    this.initData(),
                    this.initView(),
                    this.registerEvent(),
                    (c.GameInfo.CurrentSceneName = c.GameSceneNames.Home),
                    m.AllGameDatas.IS_HJ ||
                        ((this.exitButton.active = !1), (this.logoSp.spriteFrame = this.logoSpframe));
            }),
            (t.prototype.start = function () {
                u.Core.PlatformCtrl.openBanner(),
                    u.Core.PlatformCtrl.getPlatformType() == h.PLATFORM.WeChatGame
                        ? ((this.node.getChildByName("main").getChildByName("wx").active = !0),
                          (this.node.getChildByName("main").getChildByName("other").active = !1))
                        : ((this.node.getChildByName("main").getChildByName("wx").active = !1),
                          (this.node.getChildByName("main").getChildByName("other").active = !0));
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (t.prototype.initChallengeConfig = function () {
                (f.default.showTipsPanelDelay = u.Core.PlatformCtrl.getObtainGameControlValue(
                    s.OyhcrAdConfig.TipsShowSecond
                )),
                    (f.default.isShowChallengePanel =
                        1 == u.Core.PlatformCtrl.getObtainGameControlValue(s.OyhcrAdConfig.ShowChallengePanel)),
                    (f.default.isShowTipsPanel =
                        1 == u.Core.PlatformCtrl.getObtainGameControlValue(s.OyhcrAdConfig.ShowTipsPanel)),
                    (f.default.MaxMissBtnTimes = u.Core.PlatformCtrl.getObtainGameControlValue(
                        s.OyhcrAdConfig.MaxMissTimes
                    )),
                    (f.default.ChallengeLevelInterval = u.Core.PlatformCtrl.getObtainGameControlValue(
                        s.OyhcrAdConfig.ChallengeLevelInterval
                    )),
                    p.default.getLocalChallengeData(),
                    p.default.checkCurrLevel();
            }),
            (t.prototype.registerEvent = function () {
                a.default.EventManager.on("homeView_startGame", this.startGame, this);
            }),
            (t.prototype.unregisterEvent = function () {
                a.default.EventManager.off("homeView_startGame", this.startGame, this);
            }),
            (t.prototype.initData = function () {
                if (p.default.getCurSceneName() == l.SCENE_NAME.LOADING_SCENE) {
                    var e = cc.sys.now();
                    (l.default.enterHallTotalTime = Math.floor((e - l.default.gameLaunchTime) / 1e3)),
                        l.default.enterHallTotalTime;
                }
                p.default.setCurSceneName(l.SCENE_NAME.HOME_SCENE),
                    (this.lbLevel.string = "" + p.default.CUR_LEVEL),
                    (this.lbLevel2.string = "" + p.default.CUR_LEVEL);
            }),
            (t.prototype.initView = function () {
                a.default.AudioManager.playLocalMusic(d.OYHCR_BUNDLE_NAMES.COMMON, "audio/gameBg1"),
                    this.showFadeAni(null, !0);
            }),
            (t.prototype.onClickSetting = function () {
                u.Core.PlatformCtrl.openConcealAd(C.LyConcealAdConfig.click_setting_oyhcr),
                    a.default.AudioManager.playEffect(this.clickAudio),
                    a.default.PopupManager.showNormalPrefab(c.PrefabPath.SETTING, null, {
                        mode: u.Core.PopupCacheMode.Normal,
                        assetBundelName: d.OYHCR_BUNDLE_NAMES.SETTING
                    });
            }),
            (t.prototype.onClickLevelMap = function () {
                u.Core.PlatformCtrl.openConcealAd(C.LyConcealAdConfig.click_selLv_oyhcr),
                    a.default.AudioManager.playEffect(this.clickAudio),
                    a.default.PopupManager.showNormalPrefab(c.PrefabPath.LEVEL_MAP, null, {
                        mode: u.Core.PopupCacheMode.Normal,
                        assetBundelName: d.OYHCR_BUNDLE_NAMES.LEVELMAP
                    });
            }),
            (t.prototype.onClickStartGame = function () {
                a.default.AudioManager.playEffect(this.clickAudio),
                    u.Core.PlatformCtrl.openConcealAd(C.LyConcealAdConfig.click_begin_oyhcr),
                    (p.default.CUR_SELECT_LEVEL = p.default.CUR_LEVEL),
                    this.startGame();
            }),
            (t.prototype.startGame = function () {
                this.showFadeAni(function () {
                    a.default.SceneManager.go("oyhcrGameScene", null);
                });
            }),
            (t.prototype.showFadeAni = function (e, t) {
                cc.isValid(this.maskNode) &&
                    ((this.maskNode.active = !0),
                    t
                        ? a.default.EventManager.emit("mask_enterAni", e)
                        : a.default.EventManager.emit("mask_outAni", e));
            }),
            (t.prototype.onClickExit = function () {
                a.default.AudioManager.playEffect(this.clickAudio),
                    (p.default.IS_INIT = !1),
                    d.AllGameConfigs.toHomeScene(d.ALL_GAME_NAME.oyhcr);
            }),
            i([_(cc.Node)], t.prototype, "maskNode", void 0),
            i([_(cc.Label)], t.prototype, "lbLevel", void 0),
            i([_(cc.Label)], t.prototype, "lbLevel2", void 0),
            i([_(cc.AudioClip)], t.prototype, "clickAudio", void 0),
            i([_(cc.AudioClip)], t.prototype, "hallBGM", void 0),
            i([_(cc.Node)], t.prototype, "exitButton", void 0),
            i([_(cc.Sprite)], t.prototype, "logoSp", void 0),
            i([_(cc.SpriteFrame)], t.prototype, "logoSpframe", void 0),
            i([g], t)
        );
    })(cc.Component);
o.default = A;
