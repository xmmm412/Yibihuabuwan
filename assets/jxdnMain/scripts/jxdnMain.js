var t = require;
var e = module;
var o,
    i = t("LyConcealAdConfig"),
    n = t("Core"),
    a = t("AllGameConfigs"),
    s = (o = t("jxdnConfig")) && o.__esModule ? o : {default: o};
cc.Class({
    extends: cc.Component,
    properties: {
        node_sound_open: cc.Node,
        node_sound_close: cc.Node,
        node_music_open: cc.Node,
        node_music_close: cc.Node,
        label_check_point: cc.Label
    },
    onLoad: function onLoad() {},
    start: function start() {
        (this.mSoundStatus = n.Core.AudioManager.effectVolume > 0),
            (this.mMusicStatus = n.Core.AudioManager.musicVolume > 0),
            (this.node_sound_open.active = this.mSoundStatus),
            (this.node_sound_close.active = !this.mSoundStatus),
            (this.node_music_open.active = this.mMusicStatus),
            (this.node_music_close.active = !this.mMusicStatus);
    },
    ChangeLabelNum: function ChangeLabelNum() {
        this.label_check_point.string = s.default.G_Label_Num;
    },
    OpenMian: function OpenMian(t) {
        (this.mGameLobby = t), this.ChangeLabelNum();
    },
    onClickBtnSound: function onClickBtnSound() {
        n.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            this.mSoundStatus
                ? (n.Core.AudioManager.setEffectVolume(0),
                  (this.mSoundStatus = !1),
                  (this.node_sound_open.active = !1),
                  (this.node_sound_close.active = !0))
                : (n.Core.AudioManager.setEffectVolume(1),
                  (this.mSoundStatus = !0),
                  (this.node_sound_open.active = !0),
                  (this.node_sound_close.active = !1));
    },
    onClickBtnMusic: function onClickBtnMusic() {
        n.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            this.mMusicStatus
                ? (n.Core.AudioManager.setMusicVolume(0),
                  (this.mMusicStatus = !1),
                  (this.node_music_open.active = !1),
                  (this.node_music_close.active = !0))
                : (n.Core.AudioManager.setMusicVolume(1),
                  (this.mMusicStatus = !0),
                  (this.node_music_open.active = !0),
                  (this.node_music_close.active = !1));
    },
    onClickBtnStartGame: function onClickBtnStartGame() {
        n.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            n.Core.PlatformCtrl.openConcealAd(i.LyConcealAdConfig.click_begin_jxdn),
            this.mGameLobby.OnStartGame();
    },
    onClickBtnMoreGame: function onClickBtnMoreGame() {},
    onClickExit: function onClickExit() {
        n.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            a.AllGameConfigs.toHomeScene(a.ALL_GAME_NAME.jxdn);
    }
});
