var e = require;
var n = module;
var i = e("kljjwGameData"),
    o = e("kljjwGameModule"),
    a = e("Core").Core,
    t = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    r = e("LyConcealAdConfig").LyConcealAdConfig;
cc.Class({
    extends: cc.Component,
    properties: {successNode: cc.Node},
    start: function start() {
        this.mMainScene = cc.find("Canvas").getComponent("kljjwMainScene");
    },
    onClickGet: function onClickGet() {
        var e = this;
        a.AudioManager.playLocalEffect(t.COMMON, "audio/btnClick", !1),
            a.PlatformCtrl.openConcealAd(
                r.all_video,
                function (n) {
                    if (n) {
                        var a = o.addSkin(i.nextSkin);
                        o.getNextSkin(a), e.node.removeFromParent(), (e.successNode.active = !0);
                    } else e.mMainScene.showToast("观看完视频才能获得奖励哦~");
                },
                function () {
                    e.mMainScene.showToast("暂无广告...");
                }
            );
    },
    onClickExit: function onClickExit() {
        a.AudioManager.playLocalEffect(t.COMMON, "audio/btnClick", !1),
            this.node.removeFromParent(),
            (this.successNode.active = !0);
    }
});
