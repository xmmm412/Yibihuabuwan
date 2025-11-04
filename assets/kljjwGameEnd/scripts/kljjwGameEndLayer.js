var e = require;
var n = module;
var i = e("kljjwGameData"),
    o = e("kljjwGameModule"),
    a = e("kljjwGameConfig"),
    t = e("Core").Core,
    r = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    c = e("PlaformConfig").AD_NAME,
    s = e("LyConcealAdConfig").LyConcealAdConfig;
cc.Class({
    extends: cc.Component,
    properties: {
        successNode: cc.Node,
        failNode: cc.Node,
        earnSkinNode: cc.Node,
        coinAnim: cc.Animation,
        manSprite: cc.Sprite,
        earnManSprite: cc.Sprite,
        earnManName: cc.Sprite,
        gatherRateProgress: cc.ProgressBar,
        gatherRateLabel: cc.Label,
        threeToggle: cc.Toggle,
        _isSuccess: !1,
        _isGetCoin: !1,
        _canTouchBtn: !1,
        _isRunCoinAnim: !1
    },
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwMainScene")),
            (this.mkljjwGameManager = cc.find("Canvas").getComponent("kljjwGameManager")),
            this.coinAnim.on("stop", this.coinAnimCall, this);
    },
    start: function start() {
        t.PlatformCtrl.isAdReady(c.VIDEO) || this.threeToggle.uncheck();
    },
    init: function init(e) {
        (this._isSuccess = e),
            e
                ? (t.PlatformCtrl.openConcealAd(s.enter_end_kljjw), this.showSuccessLayer())
                : (t.PlatformCtrl.openConcealAd(s.enter_failEnd_kljjw), this.showFailLayer());
    },
    onDisable: function onDisable() {
        t.PlatformCtrl.closeBanner();
    },
    coinAnimCall: function coinAnimCall() {
        var e = this,
            n = this.mMainScene.coinLayer.getChildByName("sprite").convertToWorldSpaceAR(cc.v2(0, 0)),
            i = this.isThree ? 3 : 1;
        this._isRunCoinAnim = !0;
        for (
            var o = this.coinAnim.node,
                a = function a(_a) {
                    var c = o.children[_a],
                        s = c.parent.convertToNodeSpaceAR(n),
                        l = 0.1 * _a;
                    c.runAction(
                        cc.sequence(
                            cc.delayTime(l),
                            cc.moveTo(0.2, cc.v2(s.x, s.y)),
                            cc.callFunc(function () {
                                (c.active = !1),
                                    t.AudioManager.playLocalEffect(r.COMMON, "audio/goldcollect", !1),
                                    e.mMainScene.addCoinNumAnim(10 * i),
                                    _a == o.childrenCount - 1 &&
                                        ((e._isRunCoinAnim = !1),
                                        e.scheduleOnce(function () {
                                            e.mMainScene.addCoinNum(100 * i),
                                                e.mkljjwGameManager.toNextLevel(!0),
                                                e.node.removeFromParent();
                                        }, 0.5));
                            })
                        )
                    );
                },
                c = 0;
            c < o.childrenCount;
            c++
        ) {
            a(c);
        }
    },
    playGatherProgressAnim: function playGatherProgressAnim() {
        this.gatherRateProgress.progress = i.nextSkinGatherRate / 100;
        var e = i.nextSkinGatherRate;
        this.gatherRateLabel.string = e + "b";
        var n = 0;
        this.schedule(function o() {
            if (
                ((this.gatherRateProgress.progress += 0.02),
                (n += 0.02),
                (this.gatherRateLabel.string = e + Math.floor(100 * n) + "b"),
                n >= 0.1)
            )
                return (
                    this.unschedule(o),
                    (i.nextSkinGatherRate += 10),
                    100 == i.nextSkinGatherRate && ((i.nextSkinGatherRate = 0), this.showEarnSkinLayer()),
                    void t.LyCommonUtils.SaveLocalStorage(a.LOCAL_DATA_NAMES.NEXTSKINGATHERRATE, i.nextSkinGatherRate)
                );
        }, 0.1);
    },
    showSuccessLayer: function showSuccessLayer() {
        t.AudioManager.playLocalEffect(r.COMMON, "audio/success", !1),
            (this.successNode.active = !0),
            (this.failNode.active = !1),
            (this.earnSkinNode.active = !1),
            (i.nextSkin = parseInt(t.LyCommonUtils.GetLocalStorage(a.LOCAL_DATA_NAMES.NEXTSKIN, 2))),
            -1 != i.nextSkin
                ? this.playGatherProgressAnim()
                : ((this.gatherRateProgress.progress = 1), (this.gatherRateLabel.string = "100b"));
        var e = -1 != i.nextSkin ? i.nextSkin : i.useSkin;
        o.loadSprite("gameCharacter/" + e, this.manSprite);
    },
    showEarnSkinLayer: function showEarnSkinLayer() {
        (this.successNode.active = !1),
            (this.earnSkinNode.active = !0),
            (this.earnManSprite.spriteFrame = this.manSprite.spriteFrame);
        var e = -1 != i.nextSkin ? i.nextSkin : i.useSkin;
        (e = 0 == e ? -1 : e), o.loadSprite("gameCharacter/tg_name" + e, this.earnManName);
    },
    showFailLayer: function showFailLayer() {
        t.AudioManager.playLocalEffect(r.COMMON, "audio/fail", !1),
            (this.successNode.active = !1),
            (this.failNode.active = !0),
            (this.earnSkinNode.active = !1);
    },
    onClickAgain: function onClickAgain() {
        t.AudioManager.playLocalEffect(r.COMMON, "audio/btnClick", !1),
            this.node.removeFromParent(),
            this.mkljjwGameManager.loadLvPrefab(i.nowLv);
    },
    onClickJump: function onClickJump() {
        var e = this;
        t.AudioManager.playLocalEffect(r.COMMON, "audio/btnClick", !1),
            t.PlatformCtrl.openConcealAd(
                s.all_video,
                function (n) {
                    n
                        ? (e.mkljjwGameManager.toNextLevel(!0), e.node.removeFromParent())
                        : e.mMainScene.showToast("观看完视频才能跳过关卡哦~");
                },
                function () {
                    e.mMainScene.showToast("暂无广告...");
                }
            );
    },
    onClickGet: function onClickGet() {
        if (
            (t.AudioManager.playLocalEffect(r.COMMON, "audio/btnClick", !1), !this._isGetCoin && !this._isRunCoinAnim)
        ) {
            var e = this.threeToggle.isChecked;
            this.isThree = e;
            var n = this;
            e
                ? t.PlatformCtrl.openConcealAd(
                      s.all_video,
                      function (e) {
                          e
                              ? ((n._isGetCoin = !0), (n.coinAnim.node.active = !0), n.coinAnim.play())
                              : n.mMainScene.showToast("观看完视频才能获得奖励哦~");
                      },
                      function () {
                          n.mMainScene.showToast("暂无广告...");
                      }
                  )
                : ((this._isGetCoin = !0), (this.coinAnim.node.active = !0), this.coinAnim.play());
        }
    },
    onClickHome: function onClickHome() {
        t.AudioManager.playLocalEffect(r.COMMON, "audio/btnClick", !1),
            this.node.removeFromParent(),
            this.mMainScene.toMainScene(),
            this.mkljjwGameManager.toNextLevel(!0);
    },
    onClickExit: function onClickExit() {
        t.AudioManager.playLocalEffect(r.COMMON, "audio/btnClick", !1),
            this.node.removeFromParent(),
            this.mkljjwGameManager.toNextLevel(!0);
    }
});
