var e = require;
var t = module;
var n = e("kljjwGameData"),
    i = e("kljjwGameConfig"),
    o = e("Core").Core,
    a = e("AllGameConfigs"),
    s = a.KLJJW_BUNDLE_NAMES,
    c = a.AllGameConfigs,
    r = a.ALL_GAME_NAME;
cc.Class({
    extends: cc.Component,
    properties: {
        mainUI: cc.Node,
        gameUI: cc.Node,
        coinLayer: cc.Node,
        settingContent: cc.Node,
        settingBtnAnim: cc.Animation,
        musicBtn: cc.Node,
        effectBtn: cc.Node,
        _isGameStart: !1
    },
    onLoad: function onLoad() {
        n.initData(),
            (this.mkljjwGameManager = this.node.getComponent("kljjwGameManager")),
            (this.mSpEffectManager = this.node.getComponent("kljjwSpEffectManager"));
    },
    start: function start() {
        this.toMainScene(!0),
            this.setMusicAndEffectUI(!0, !0),
            this.updateCoinNum(),
            o.AudioManager.playLocalMusic(s.COMMON, "audio/BGM");
    },
    updateCoinNum: function updateCoinNum() {
        var e = this.coinLayer.getComponentInChildren(cc.Label),
            t = parseInt(o.LyCommonUtils.GetLocalStorage(i.LOCAL_DATA_NAMES.COIN, 0));
        e.string = t + "";
    },
    addCoinNumAnim: function addCoinNumAnim(e) {
        var t = this.coinLayer.getChildByName("sprite"),
            n = this.coinLayer.getComponentInChildren(cc.Label);
        t.runAction(
            cc.sequence(
                cc.scaleTo(0.1, 1.2),
                cc.callFunc(function () {
                    n.string = Number(n.string) + e;
                }),
                cc.scaleTo(0.1, 1)
            )
        );
    },
    addCoinNum: function addCoinNum(e) {
        var t = parseInt(o.LyCommonUtils.GetLocalStorage(i.LOCAL_DATA_NAMES.COIN, 0)),
            n = this.coinLayer.getComponentInChildren(cc.Label),
            a = parseInt(t) + parseInt(e);
        (n.string = a + ""), o.LyCommonUtils.SaveLocalStorage(i.LOCAL_DATA_NAMES.COIN, a);
    },
    setMusicAndEffectUI: function setMusicAndEffectUI(e, t) {
        if ((void 0 === e && (e = !1), void 0 === t && (t = !1), e)) {
            var n = o.AudioManager.musicVolume > 0;
            this.setMusicAndEffectBtnUI(this.musicBtn, n);
        }
        if (t) {
            var i = o.AudioManager.effectVolume > 0;
            this.setMusicAndEffectBtnUI(this.effectBtn, i);
        }
    },
    setMusicAndEffectBtnUI: function setMusicAndEffectBtnUI(e, t) {
        var n = e.getChildByName("open"),
            i = e.getChildByName("close");
        (n.active = t), (i.active = !t);
    },
    addEarnSkinLayer: function addEarnSkinLayer(e) {
        var t = this;
        o.ResLoader.load(
            s.SKIN,
            "prefab/earnSkinLayer",
            function (n) {
                var i = cc.instantiate(n),
                    o = i.getComponent("kljjwEarnSkinLayer2");
                t.mkljjwGameManager.layers.addChild(i), (i.position = cc.v2(0, 0)), o.updateUI(e);
            },
            cc.Prefab
        );
    },
    showToast: function showToast(e) {
        o.LyUtils.showToast(e);
    },
    toMainScene: function toMainScene(e) {
        void 0 === e && (e = !1),
            (this._isGameStart = !1),
            o.PlatformCtrl.openBanner(),
            (this.mainUI.active = !0),
            (this.gameUI.active = !1);
    },
    toGameScene: function toGameScene() {
        (this._isGameStart = !0), o.PlatformCtrl.closeBanner(), (this.mainUI.active = !1), (this.gameUI.active = !0);
    },
    onClickFeedback: function onClickFeedback() {},
    onClickNextLevel: function onClickNextLevel() {
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1), this.mkljjwGameManager.toNextLevel(!0);
    },
    onClickStart: function onClickStart() {
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1),
            this.toGameScene(),
            this.mkljjwGameManager.getTestLv();
    },
    onClickSetting: function onClickSetting() {
        var e = this;
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1);
        var t = this.settingContent.active;
        t
            ? (this.settingBtnAnim.playAdditive("SettingCloseAnim"),
              this.scheduleOnce(function () {
                  e.settingContent.active = !t;
              }, 0.3))
            : ((this.settingContent.active = !t), this.settingBtnAnim.playAdditive("SettingOpenAnim"));
    },
    onClickSkin: function onClickSkin() {
        var e = this;
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1),
            o.ResLoader.load(
                s.SKIN,
                "prefab/skinLayer",
                function (t) {
                    var n = cc.instantiate(t);
                    e.mkljjwGameManager.layers.addChild(n), (n.position = cc.v2(0, 0));
                },
                cc.Prefab
            );
    },
    onClickMusic: function onClickMusic() {
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1);
        var e = o.AudioManager.musicVolume > 0 ? 0 : o.AudioManager.maxMusicVolume;
        o.AudioManager.setMusicVolume(e), this.setMusicAndEffectUI(!0, !1);
    },
    onClickEffect: function onClickEffect() {
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1);
        var e = o.AudioManager.effectVolume > 0 ? 0 : 1;
        o.AudioManager.setEffectVolume(e), this.setMusicAndEffectUI(!1, !0);
    },
    onClickPause: function onClickPause() {
        var e = this;
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1),
            o.ResLoader.load(
                s.PAUSE,
                "prefab/PauseLayer",
                function (t) {
                    var n = cc.instantiate(t);
                    e.node.addChild(n), (n.position = cc.v2(0, 0));
                },
                cc.Prefab
            );
    },
    onClickExit: function onClickExit() {
        o.AudioManager.playLocalEffect(s.COMMON, "audio/btnClick", !1),
            (cc.director.getPhysicsManager().enabled = !1),
            (n._isInitData = !1),
            c.toHomeScene(r.kljjw);
    }
});
