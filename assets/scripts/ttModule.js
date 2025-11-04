var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.ttModule = void 0);
var n = e("PlaformConfig"),
    i = e("ttConstant"),
    r = e("ttUtils"),
    a = e("ToutiaoGameRecorderTs"),
    s = window.tt,
    c = (function () {
        function e() {}
        return (
            (e.init = function () {
                r.ttUtils.setKeepScreenOn(),
                    setTimeout(function () {
                        a.ToutiaoGameRecorderTs.initRecord();
                    }, 100);
            }),
            (e.openBanner = function () {
                l.openAd();
            }),
            (e.closeBanner = function () {
                l.close();
            }),
            (e.closeAd = function (e) {
                e == n.AD_NAME.BANNER && this.closeBanner();
            }),
            (e.isAdReady = function (e) {
                var t = !0;
                return e == n.AD_NAME.VIDEO ? (t = u.isAdReady()) : e == n.AD_NAME.INTERS && (t = f.isAdReady()), t;
            }),
            (e.UpBanner = function (e, t) {
                void 0 === e && (e = null), void 0 === t && (t = 0.75), "function" == typeof e && e();
            }),
            (e.openAd = function (e, t, o) {
                e == n.AD_NAME.BANNER
                    ? l.openAd()
                    : e == n.AD_NAME.VIDEO
                    ? u.openAd(t, o)
                    : e == n.AD_NAME.INTERS && f.openAd(o);
            }),
            (e.openRecord = function () {
                a.ToutiaoGameRecorderTs.startRecord();
            }),
            (e.stopRecord = function (e) {
                a.ToutiaoGameRecorderTs.stopRecord(e) && a.ToutiaoGameRecorderTs.addShareLayer();
            }),
            (e.pauseRecord = function () {
                a.ToutiaoGameRecorderTs.pauseRecord();
            }),
            (e.resumeRecord = function () {
                a.ToutiaoGameRecorderTs.resumeRecord();
            }),
            (e.showUserProLayer = function () {}),
            (e.getAdConfig = function () {
                return i.ttConstant.AD_CONFIG;
            }),
            e
        );
    })();
o.ttModule = c;
var l = (function () {
        function e() {}
        return (
            (e.load = function () {
                console.log("TouTiaoAd banner load success"), e.bannerAd.show();
            }),
            (e.openAd = function () {
                if (e.bannerAd) e.bannerAd.show();
                else {
                    console.log("加载banner");
                    var t = s.getSystemInfoSync(),
                        o = t.screenWidth,
                        n = t.screenHeight;
                    (e.bannerAd = s.createBannerAd({
                        adUnitId: e.adUnitId,
                        adIntervals: 45,
                        style: {left: 0, top: n - 80, width: o}
                    })),
                        (e.bannerAd.style.width = o),
                        (e.bannerAd.style.left = (o - e.bannerAd.style.width) / 2),
                        (e.bannerAd.style.top = n - 100),
                        e.bannerAd.onLoad(e.load),
                        e.bannerAd.onError(function (e) {
                            console.error("TouTiaoAd banner load error : ", e);
                        });
                }
            }),
            (e.close = function () {
                e.bannerAd && e.bannerAd.hide();
            }),
            (e.destoryAd = function () {
                e.bannerAd && (e.bannerAd.offLoad(), e.bannerAd.offError(), e.bannerAd.hide(), (e.bannerAd = null));
            }),
            (e.adUnitId = i.ttConstant.AD_AdUnitId.BANNER),
            (e.bannerAd = null),
            e
        );
    })(),
    u = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                (e.isReady = !0), console.log("TouTiaoAd - video - onLoad - ", e.isReady);
            }),
            (e.onError = function (t) {
                console.log("TouTiaoAd - video - onError:", t && t.errCode, t && t.errMsg),
                    (e.openAdCallback = null),
                    (e.closeAdCallback = null),
                    e.videoAd &&
                        (e.videoAd.offLoad(e.onLoad), e.videoAd.offError(e.onError), e.videoAd.offClose(e.onClose));
            }),
            (e.onClose = function (t) {
                console.log("TouTiaoAd - video - onClose"),
                    t && t.isEnded
                        ? (console.log("TouTiaoAd - video - onClose - 正常播放结束，可以下发游戏奖励"),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!0))
                        : (console.log("TouTiaoAd - video - onClose - 播放中途退出，不下发游戏奖励"),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!1)),
                    (e.openAdCallback = null),
                    (e.closeAdCallback = null),
                    e.videoAd &&
                        (e.videoAd.offLoad(e.onLoad), e.videoAd.offError(e.onError), e.videoAd.offClose(e.onClose));
            }),
            (e.isAdReady = function () {
                return e.isReady;
            }),
            (e.openAd = function (t, o) {
                (e.isReady = !1),
                    e.videoAd ||
                        (console.log("创建视频广告: ", e.adUnitId),
                        (e.videoAd = s.createRewardedVideoAd({adUnitId: e.adUnitId}))),
                    e.videoAd.onLoad(e.onLoad),
                    e.videoAd.onError(e.onError);
                var n = e.videoAd.load();
                n &&
                    n
                        .then(function () {
                            console.log("TouTiaoAd - video - preloadAd - 激励视频广告加载成功");
                            var t = e.videoAd.show();
                            t
                                ? (t
                                      .then(function () {
                                          console.log("TouTiaoAd - video - openAd - 激励视频广告显示成功");
                                      })
                                      .catch(function (e) {
                                          console.log("TouTiaoAd - video - openAd - 激励视频广告显示失败", e);
                                      }),
                                  (e.closeAdCallback = o),
                                  e.videoAd.onClose(e.onClose))
                                : (console.log("TouTiaoAd - video - openAd - t_ad = null"),
                                  "function" == typeof o && o(!0));
                        })
                        .catch(function () {
                            o(!0);
                        });
            }),
            (e.close = function () {}),
            (e.adUnitId = i.ttConstant.AD_AdUnitId.VIDEO),
            (e.videoAd = null),
            (e.isReady = !1),
            (e.openAdCallback = null),
            (e.closeAdCallback = null),
            e
        );
    })(),
    f = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                console.log("TouTiaoAd InterstitialAd load success"), e.interstitialAd.show();
            }),
            (e.onError = function (t) {
                console.error("TouTiaoAd InterstitialAd onError err = ", JSON.stringify(t)),
                    "function" == typeof e.closeAdCallback && e.closeAdCallback(!1),
                    (e.closeAdCallback = null),
                    e.interstitialAd &&
                        (e.interstitialAd.offLoad(e.onLoad),
                        e.interstitialAd.offError(e.onError),
                        e.interstitialAd.offClose(e.onClose),
                        e.interstitialAd.destroy(),
                        (e.interstitialAd = null));
            }),
            (e.onClose = function () {
                "function" == typeof e.closeAdCallback && e.closeAdCallback(!0),
                    (e.closeAdCallback = null),
                    e.interstitialAd &&
                        (e.interstitialAd.offLoad(e.onLoad),
                        e.interstitialAd.offError(e.onError),
                        e.interstitialAd.offClose(e.onClose),
                        e.interstitialAd.destroy(),
                        (e.interstitialAd = null));
            }),
            (e.openAd = function (t) {
                e.interstitialAd || (e.interstitialAd = s.createInterstitialAd({adUnitId: e.adUnitId})),
                    e.interstitialAd.onError(e.onError),
                    e.interstitialAd.onClose(e.onClose),
                    e.interstitialAd.onLoad(e.onLoad),
                    e.interstitialAd.load(),
                    (e.closeAdCallback = t);
            }),
            (e.isAdReady = function () {
                return !0;
            }),
            (e.adUnitId = i.ttConstant.AD_AdUnitId.INTERSTITIAL),
            (e.interstitialAd = null),
            (e.closeAdCallback = null),
            e
        );
    })();
