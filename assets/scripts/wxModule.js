var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.wxModule = void 0);
var n,
    i = e("PlaformConfig"),
    r = e("Core"),
    a = e("wxReYunControl"),
    s = e("wxConstant"),
    c = e("wxUtils");
(function (e) {
    (e[(e.VIDEO = 1)] = "VIDEO"),
        (e[(e.SHARE = 2)] = "SHARE"),
        (e[(e.NORMAL_VIDEO = 3)] = "NORMAL_VIDEO"),
        (e[(e.NONE = 4)] = "NONE");
})(n || (n = {}));
var l = window.wx,
    u = (function () {
        function e() {}
        return (
            (e.init = function () {
                console.log("当前渠道是微信  正在初始化中.............."),
                    setTimeout(function () {
                        d.initVideoAd();
                    }, 50);
            }),
            (e.openBanner = function () {
                f.openAd();
            }),
            (e.closeBanner = function () {
                f.close();
            }),
            (e.closeAd = function (e) {
                e == i.AD_NAME.BANNER && this.closeBanner();
            }),
            (e.isAdReady = function (e) {
                var t = !0;
                return e == i.AD_NAME.VIDEO ? (t = d.isAdReady()) : e == i.AD_NAME.INTERS && (t = p.isAdReady()), t;
            }),
            (e.UpBanner = function (e, t) {
                void 0 === e && (e = null), void 0 === t && (t = 0.75), "function" == typeof e && e();
            }),
            (e.openAd = function (e, t, o) {
                e == i.AD_NAME.BANNER
                    ? f.openAd()
                    : e == i.AD_NAME.VIDEO
                    ? d.openAd(t, o)
                    : e == i.AD_NAME.INTERS && p.openAd(null, o);
            }),
            (e.openCustomAd = function (e, t, o) {
                void 0 === t && (t = 0),
                    void 0 === o && (o = 0),
                    console.log("展示customAd"),
                    1 == e ? h.openAd(t, o) : 2 == e ? _.openAd(t, o) : 3 == e && g.openAd(t, o);
            }),
            (e.closeCustomAd = function (e) {
                1 == e ? h.closeAd() : 2 == e ? _.closeAd() : 3 == e && g.closeAd();
            }),
            (e.getAdConfig = function () {
                return s.wxConstant.AD_CONFIG;
            }),
            (e.Sharetwice = 5),
            e
        );
    })();
o.wxModule = u;
var f = (function () {
        function e() {}
        return (
            (e.load = function () {}),
            (e.openAd = function () {}),
            (e.close = function () {
                e.bannerAd && e.bannerAd.hide();
            }),
            (e.destoryAd = function () {
                e.bannerAd && (e.bannerAd.hide(), (e.bannerAd = null));
            }),
            (e.adUnitId = s.wxConstant.AD_AdUnitId.BANNER),
            (e.bannerAd = null),
            e
        );
    })(),
    d = (function () {
        function e() {}
        return (
            (e.initVideoAd = function () {
                e.videoAd || (e.videoAd = l.createRewardedVideoAd({adUnitId: e.adUnitId})), e.loadAd();
            }),
            (e.loadAd = function (t) {
                void 0 === t && (t = !0),
                    (e.videoAd || e.isLoadingAd) &&
                        (t && (e.requistAdFailCount = 0),
                        (e.wxShareCallFunc = null),
                        (e.isLoadingAd = !0),
                        console.log("wx 加载新的video广告"),
                        e.videoAd.onLoad(e.onLoad),
                        e.videoAd.onError(e.onError),
                        e.videoAd.load());
            }),
            (e.onLoad = function (t) {
                (e.requistAdFailCount = 0),
                    (e.isLoadingAd = !1),
                    t
                        ? (1 == t.rewardValue && 0 == t.shareValue
                              ? (e.nowAdConfig.type = n.VIDEO)
                              : 0 == t.rewardValue && 1 == t.shareValue
                              ? (e.nowAdConfig.type = n.SHARE)
                              : (e.nowAdConfig.type = n.NORMAL_VIDEO),
                          (e.nowAdConfig.rewardValue = t.rewardValue),
                          (e.nowAdConfig.shareValue = t.shareValue))
                        : (console.log("微信 未拉取到Video激励托管广告"),
                          (e.nowAdConfig.type = n.NORMAL_VIDEO),
                          (e.nowAdConfig.rewardValue = 0),
                          (e.nowAdConfig.shareValue = 0)),
                    (e.nowAdConfig.checkNum = 20 * Math.random());
            }),
            (e.onError = function (t) {
                console.log("wxAd - video - onError:", t && t.errCode, t && t.errMsg),
                    (e.nowAdConfig = {type: n.NONE, rewardValue: 0, shareValue: 0, checkNum: 0}),
                    setTimeout(function () {
                        e.videoAd.offLoad(e.onLoad), e.videoAd.offError(e.onError);
                    }, 20),
                    setTimeout(function () {
                        (e.requistAdFailCount += 1),
                            e.requistAdFailCount <= 5
                                ? e.loadAd(!1)
                                : (console.log("wxAd 加载激励视频广告失败次数大于5次, 暂时不进行加载"),
                                  (e.isLoadingAd = !1));
                    }, 100);
            }),
            (e.onClose = function (t) {
                console.log("wxAd - video - onClose"),
                    t && t.isEnded
                        ? (console.log("wxAd - video - onClose - 正常播放结束，可以下发游戏奖励"),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!0),
                          a.wxReYunControl.addVideoIpu())
                        : (console.log("wxAd - video - onClose - 播放中途退出，不下发游戏奖励"),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!1)),
                    setTimeout(function () {
                        (e.openAdCallback = null), (e.closeAdCallback = null);
                    }, 10),
                    e.videoAd &&
                        (e.videoAd.offLoad(e.onLoad),
                        e.videoAd.offError(e.onError),
                        e.videoAd.offClose(e.onClose),
                        (e.nowAdConfig = {type: n.NONE, rewardValue: 0, shareValue: 0, checkNum: 0}),
                        setTimeout(function () {
                            e.loadAd();
                        }, 30));
            }),
            (e.openAd = function (t, o) {
                (e.openAdCallback = t),
                    (e.closeAdCallback = o),
                    console.log("当前类型为: ", JSON.stringify(e.nowAdConfig)),
                    e.nowAdConfig.type == n.VIDEO
                        ? (e.videoAd.onClose(e.onClose), this.showAd(), this.reportAdClick())
                        : e.nowAdConfig.type == n.SHARE
                        ? (this.shareAd(), this.reportAdClick())
                        : e.nowAdConfig.type == n.NORMAL_VIDEO
                        ? (e.videoAd.onClose(e.onClose), this.showAd(), this.reportAdClick())
                        : this.failOpenAd();
            }),
            (e.failOpenAd = function () {
                e.isLoadingAd
                    ? (e.VideoFailBack(),
                      (e.openAdCallback = null),
                      (e.closeAdCallback = null),
                      e.videoAd.offLoad(e.onLoad),
                      e.videoAd.offError(e.onError),
                      (e.nowAdConfig = {type: n.NONE, rewardValue: 0, shareValue: 0, checkNum: 0}),
                      setTimeout(function () {
                          e.loadAd();
                      }, 10))
                    : (e.videoAd.onClose(e.onClose), this.showAd(), e.reportAd(1, 0, 0), e.reportAd(2, 0, 0));
            }),
            (e.offAdCallFunc = function () {
                (e.nowAdConfig = {type: n.NONE, rewardValue: 0, shareValue: 0, checkNum: 0}),
                    (e.openAdCallback = null),
                    (e.closeAdCallback = null),
                    e.videoAd.offLoad(e.onLoad),
                    e.videoAd.offError(e.onError),
                    e.videoAd.offClose(e.onClose);
            }),
            (e.showAd = function () {
                var t = this,
                    o = e.videoAd.show();
                o
                    ? o
                          .then(function () {
                              console.log("wxAd - video - openAd - 激励视频广告显示成功"),
                                  e.nowAdConfig.type == n.VIDEO && t.reportAdClickSuccess(),
                                  "function" == typeof e.openAdCallback && e.openAdCallback(!0);
                          })
                          .catch(function (o) {
                              console.log("wxAd - video - openAd - 激励视频广告显示失败", o),
                                  e.nowAdConfig.type == n.VIDEO && t.reportAdClickFail(),
                                  "function" == typeof e.openAdCallback && e.openAdCallback(!1),
                                  e.VideoFailBack(),
                                  e.offAdCallFunc(),
                                  setTimeout(function () {
                                      e.loadAd();
                                  }, 20);
                          })
                    : (console.log("wxAd - video - openAd - t_ad = null"),
                      e.nowAdConfig.type == n.VIDEO && this.reportAdClickFail(),
                      "function" == typeof e.openAdCallback && e.openAdCallback(!1),
                      e.VideoFailBack(),
                      e.offAdCallFunc(),
                      setTimeout(function () {
                          e.loadAd();
                      }, 20));
            }),
            (e.shareAd = function () {
                "function" == typeof e.closeAdCallback && e.closeAdCallback(!0),
                    this.reportAdClickSuccess(),
                    e.videoAd.offLoad(e.onLoad),
                    e.videoAd.offError(e.onError),
                    e.videoAd.destroy(),
                    (e.videoAd = null),
                    (e.nowAdConfig = {type: n.NONE, rewardValue: 0, shareValue: 0, checkNum: 0}),
                    (e.closeAdCallback = null),
                    (e.openAdCallback = null),
                    (e.wxShareCallFunc = function () {
                        e.videoAd ||
                            (console.log("创建新的"), (e.videoAd = l.createRewardedVideoAd({adUnitId: e.adUnitId}))),
                            e.loadAd(),
                            (e.wxShareCallFunc = null);
                    }),
                    c.wxUtils.Share(e.nowAdConfig.shareValue);
            }),
            (e.VideoFailBack = function () {
                u.Sharetwice > 0
                    ? (c.wxUtils.Share(e.nowAdConfig.shareValue),
                      u.Sharetwice--,
                      c.wxUtils.setSharetwice(u.Sharetwice),
                      "function" == typeof e.closeAdCallback && e.closeAdCallback(!0))
                    : ("function" == typeof e.openAdCallback && e.openAdCallback(!1),
                      r.Core.LyUtils.showToast("视频加载中,请稍后再试"));
            }),
            (e.isAdReady = function () {
                return !0;
            }),
            (e.close = function () {}),
            (e.reportAdShow = function () {
                console.log("上报   reportAdShow", e.nowAdConfig.type),
                    e.nowAdConfig.type == n.VIDEO
                        ? e.reportAd(1, 0, 1)
                        : e.nowAdConfig.type == n.SHARE
                        ? e.reportAd(1, 1, 1)
                        : e.nowAdConfig.type == n.NORMAL_VIDEO && e.reportAd(1, 0, 0);
            }),
            (e.reportAdClick = function () {
                return (
                    console.log("上报   reportAdClick"),
                    e.nowAdConfig.type == n.VIDEO
                        ? e.reportAd(2, 0, 1)
                        : e.nowAdConfig.type == n.SHARE
                        ? e.reportAd(2, 1, 1)
                        : e.nowAdConfig.type == n.NORMAL_VIDEO && e.reportAd(2, 0, 0),
                    null
                );
            }),
            (e.reportAdLeave = function () {
                console.log("上报   reportAdLeave"),
                    e.nowAdConfig.type == n.VIDEO
                        ? e.reportAd(3, 0, 1)
                        : e.nowAdConfig.type == n.SHARE
                        ? e.reportAd(3, 1, 1)
                        : e.nowAdConfig.type == n.NORMAL_VIDEO && e.reportAd(3, 0, 0);
            }),
            (e.reportAdClickSuccess = function () {
                console.log("上报   reportAdClickSuccess : ", e.nowAdConfig.type),
                    e.nowAdConfig.type == n.VIDEO
                        ? e.reportAd(4, 0, 1)
                        : e.nowAdConfig.type == n.SHARE
                        ? e.reportAd(4, 1, 1)
                        : e.nowAdConfig.type == n.NORMAL_VIDEO && e.reportAd(4, 0, 0);
            }),
            (e.reportAdClickFail = function () {
                console.log("上报   reportAdClickFail"),
                    e.nowAdConfig.type == n.VIDEO
                        ? e.reportAd(5, 0, 1)
                        : e.nowAdConfig.type == n.SHARE
                        ? e.reportAd(5, 1, 1)
                        : e.nowAdConfig.type == n.NORMAL_VIDEO && e.reportAd(5, 0, 0);
            }),
            (e.reportAd = function (t, o, n) {
                var i = e.videoAd.reportShareBehavior({
                    operation: t,
                    currentShow: o,
                    strategy: n,
                    adunit: e.adUnitId,
                    sceneID: "game",
                    shareValue: e.nowAdConfig.shareValue,
                    rewardValue: e.nowAdConfig.rewardValue
                });
                console.log("report config = ", i);
            }),
            (e.enterShareReport = function (t, o) {
                if (e && e.videoAd) {
                    var n = e.videoAd.reportShareBehavior({
                        operation: 6,
                        inviteUser: t,
                        adunit: e.adUnitId,
                        sceneID: "game",
                        shareValue: o,
                        rewardValue: 0
                    });
                    console.log("enterShareReport config = ", n);
                } else
                    setTimeout(function () {
                        e.enterShareReport(t, o);
                    }, 1500);
            }),
            (e.adUnitId = s.wxConstant.AD_AdUnitId.VIDEO),
            (e.videoAd = null),
            (e.isReady = !1),
            (e.openAdCallback = null),
            (e.closeAdCallback = null),
            (e.isLoadingAd = !1),
            (e.requistAdFailCount = 0),
            (e.wxShareCallFunc = null),
            (e.isClickOpenVideo = !1),
            (e.nowAdConfig = {type: n.NONE, rewardValue: 0, shareValue: 0, checkNum: 0}),
            e
        );
    })(),
    p = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                (e.isReady = !0), console.log("wxAd - InterstitialAd - onLoad - ", e.isReady);
            }),
            (e.onError = function (e) {
                console.log("wxAd - InterstitialAd - onError:", e && e.errCode, e && e.errMsg);
            }),
            (e.onClose = function (t) {
                console.log("wxAd - InterstitialAd - onClose"),
                    t && t.isEnded
                        ? (console.log("wxAd - InterstitialAd - onClose - 正常播放结束，可以下发游戏奖励"),
                          console.log("InterstitialAd.closeAdCallback = ", e.closeAdCallback),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!0))
                        : (console.log("wxAd - InterstitialAd - onClose - 播放中途退出，不下发游戏奖励"),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!1)),
                    setTimeout(function () {
                        (e.openAdCallback = null), (e.closeAdCallback = null);
                    }, 10),
                    e.interAd &&
                        (e.interAd.offLoad(e.onLoad), e.interAd.offError(e.onError), e.interAd.offClose(e.onClose));
            }),
            (e.isAdReady = function () {
                return e.isReady;
            }),
            (e.openAd = function (t, o) {
                (e.isReady = !1),
                    e.interAd || (e.interAd = l.createInterstitialAd({adUnitId: e.adUnitId})),
                    e.interAd.onLoad(e.onLoad),
                    e.interAd.onError(e.onError);
                var n = e.interAd.load();
                n &&
                    n
                        .then(function () {
                            console.log("wxAd - inter - preloadAd - 插屏广告加载成功");
                            var n = e.interAd.show();
                            n
                                ? (n
                                      .then(function () {
                                          a.wxReYunControl.addInterIpu(),
                                              console.log("wxAd - inter - openAd - 插屏广告显示成功"),
                                              "function" == typeof t && t(!0);
                                      })
                                      .catch(function (e) {
                                          console.log("wxAd - inter - openAd - 插屏广告显示失败", e),
                                              "function" == typeof t && t(!1);
                                      }),
                                  (e.closeAdCallback = o),
                                  e.interAd.onClose(e.onClose),
                                  console.log("设置关闭回调~~~~~~~~~~~~~~"))
                                : (console.log("wxAd - inter - openAd - t_ad = null"), "function" == typeof o && o(!1));
                        })
                        .catch(function () {
                            t(!1);
                        });
            }),
            (e.close = function () {}),
            (e.adUnitId = s.wxConstant.AD_AdUnitId.INTERSTITIAL),
            (e.interAd = null),
            (e.isReady = !1),
            (e.openAdCallback = null),
            (e.closeAdCallback = null),
            e
        );
    })(),
    h = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                (e.isReady = !0), console.log("wxAd - CustomAd_1 - onLoad - ", e.isReady), e.ad.show();
            }),
            (e.onError = function (t) {
                console.log("wxAd - CustomAd_1 - onError:", t && t.errCode, t && t.errMsg),
                    e.ad &&
                        (e.ad.offLoad(e.onLoad),
                        e.ad.offError(e.onError),
                        e.ad.destroy(),
                        setTimeout(function () {
                            e.ad = null;
                        }, 100)),
                    (e.isReady = !1);
            }),
            (e.openAd = function (t, o) {
                console.log("left1 = ", t),
                    console.log("top1 = ", o),
                    e.ad
                        ? e.ad.show()
                        : ((e.ad = l.createCustomAd({adUnitId: e.adUnitId, adIntervals: 30, style: {left: t, top: o}})),
                          e.ad.onLoad(e.onLoad),
                          e.ad.onError(e.onError));
            }),
            (e.isShow = function () {
                var t = !1;
                return e.ad && (t = e.ad.isShow()), t;
            }),
            (e.closeAd = function () {
                e.isShow() && e.ad.hide();
            }),
            (e.adUnitId = s.wxConstant.AD_AdUnitId.CUSTOM_1),
            (e.ad = null),
            (e.isReady = !1),
            e
        );
    })(),
    _ = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                (e.isReady = !0), console.log("wxAd - CustomAd_2 - onLoad - ", e.isReady), e.ad.show();
            }),
            (e.onError = function (t) {
                console.log("wxAd - CustomAd_2 - onError:", t && t.errCode, t && t.errMsg),
                    e.ad &&
                        (e.ad.offLoad(e.onLoad),
                        e.ad.offError(e.onError),
                        e.ad.destroy(),
                        setTimeout(function () {
                            e.ad = null;
                        }, 100)),
                    (e.isReady = !1);
            }),
            (e.openAd = function (t, o) {
                console.log("left2 = ", 0),
                    console.log("top2 = ", o),
                    e.ad
                        ? e.ad.show()
                        : ((e.ad = l.createCustomAd({adUnitId: e.adUnitId, adIntervals: 30, style: {left: 0, top: o}})),
                          e.ad.onLoad(e.onLoad),
                          e.ad.onError(e.onError));
            }),
            (e.isShow = function () {
                var t = !1;
                return e.ad && (t = e.ad.isShow()), t;
            }),
            (e.closeAd = function () {
                e.isShow() && e.ad.hide();
            }),
            (e.adUnitId = s.wxConstant.AD_AdUnitId.CUSTOM_2),
            (e.ad = null),
            (e.isReady = !1),
            e
        );
    })(),
    g = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                (e.isReady = !0), console.log("wxAd - CustomAd_3 - onLoad - ", e.isReady), e.ad.show();
            }),
            (e.onError = function (t) {
                console.log("wxAd - CustomAd_3 - onError:", t && t.errCode, t && t.errMsg),
                    e.ad &&
                        (e.ad.offLoad(e.onLoad),
                        e.ad.offError(e.onError),
                        e.ad.destroy(),
                        setTimeout(function () {
                            e.ad = null;
                        }, 100)),
                    (e.isReady = !1);
            }),
            (e.openAd = function (t, o) {
                console.log("left3 = ", t),
                    console.log("top3 = ", o),
                    e.ad
                        ? e.ad.show()
                        : ((e.ad = l.createCustomAd({adUnitId: e.adUnitId, adIntervals: 30, style: {left: t, top: o}})),
                          e.ad.onLoad(e.onLoad),
                          e.ad.onError(e.onError));
            }),
            (e.isShow = function () {
                var t = !1;
                return e.ad && (t = e.ad.isShow()), t;
            }),
            (e.closeAd = function () {
                e.isShow() && e.ad.hide();
            }),
            (e.adUnitId = s.wxConstant.AD_AdUnitId.CUSTOM_3),
            (e.ad = null),
            (e.isReady = !1),
            e
        );
    })();
