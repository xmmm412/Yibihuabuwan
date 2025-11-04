var e = require;
var n = module;
var o = e("kljjwGameData"),
    a = e("kljjwGameConfig"),
    r = e("Core").Core,
    t = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    i = e("LyConcealAdConfig").LyConcealAdConfig;
cc.Class({
    extends: cc.Component,
    properties: {},
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwMainScene")),
            (this.mkljjwGameManager = cc.find("Canvas").getComponent("kljjwGameManager"));
    },
    start: function start() {},
    onEnable: function onEnable() {
        r.PlatformCtrl.openConcealAd(i.enter_pause_kljjw), r.PlatformCtrl.openBanner();
    },
    onDisable: function onDisable() {},
    onClickContinue: function onClickContinue() {
        r.AudioManager.playLocalEffect(t.COMMON, "audio/btnClick", !1),
            r.PlatformCtrl.closeBanner(),
            this.node.removeFromParent();
    },
    onClickHome: function onClickHome() {
        r.AudioManager.playLocalEffect(t.COMMON, "audio/btnClick", !1);
        var e = o.nowLv;
        e > a._maxLevel && (e = parseInt(r.LyCommonUtils.GetLocalStorage(a.LOCAL_DATA_NAMES.NOWLVPREFABINDEX, 5))),
            this.mkljjwGameManager.loadLvPrefab(e),
            this.mMainScene.toMainScene(),
            this.node.removeFromParent();
    },
    onClickReset: function onClickReset() {
        r.AudioManager.playLocalEffect(t.COMMON, "audio/btnClick", !1);
        var e = o.nowLv;
        e > a._maxLevel && (e = parseInt(r.LyCommonUtils.GetLocalStorage(a.LOCAL_DATA_NAMES.NOWLVPREFABINDEX, 5))),
            this.mkljjwGameManager.loadLvPrefab(e),
            r.PlatformCtrl.closeBanner(),
            this.node.removeFromParent();
    },
    onClickJump: function onClickJump() {
        var e = this;
        r.AudioManager.playLocalEffect(t.COMMON, "audio/btnClick", !1),
            r.PlatformCtrl.openConcealAd(
                i.all_video,
                function (n) {
                    n
                        ? (e.mkljjwGameManager.toNextLevel(!0), r.PlatformCtrl.closeBanner(), e.node.removeFromParent())
                        : e.mMainScene.showToast("观看完视频才能跳过关卡哦~");
                },
                function () {
                    e.mMainScene.showToast("暂无广告...");
                }
            );
    }
});
