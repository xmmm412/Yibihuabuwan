var e = require;
var t = module;
var o = exports;
var n =
    (this && this.__decorate) ||
    function (e, t, o, n) {
        var i,
            r = arguments.length,
            a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
        if (
            "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
            "function" == typeof Reflect.decorate
        )
            a = Reflect.decorate(e, t, o, n);
        else
            for (var s = e.length - 1; s >= 0; s--) {
                (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
            }
        return r > 3 && a && Object.defineProperty(t, o, a), a;
    };
Object.defineProperty(o, "__esModule", {value: !0}),
    (o.qqModule = o.BlockAd = o.InterstitialAd = o.VideoAd = o.BannerAd = void 0);
var i,
    r = cc._decorator,
    a = r.ccclass;
r.property,
    (function (e) {
        (e.BANNER = "4f514c6258c227b3bc60201966b5a379"),
            (e.VIDEO = "1385d157a9ca54916883ba1980966895"),
            (e.INTERSTITIAL = "6d9ff593091a205d225efc4008ba01e7"),
            (e.BLOCK = "5aa657e172b41f510a162ba500cd0f00"),
            (e.NATIVE_RE_FL = ""),
            (e.NATIVE_RE_NINE = ""),
            (e.NATIVE_RE_BANNER = ""),
            (e.NATIVE_ICON = ""),
            (e.NATIVE_BIG_PIC = ""),
            (e.NATIVE_SMALL_PIC = ""),
            (e.NATIVE_MORE_PIC = "");
    })(i || (i = {}));
var s = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.load = function () {
            console.log("qqAd banner load success"), t.bannerAd.show();
        }),
        (e.openAd = function () {
            if (t.bannerAd) t.bannerAd.show();
            else {
                console.log("加载banner");
                var e = qq.getSystemInfoSync(),
                    o = e.screenWidth,
                    n = e.screenHeight;
                (t.bannerAd = qq.createBannerAd({adUnitId: t.adUnitId, style: {left: 0, top: n - 100, width: o}})),
                    t.bannerAd.onResize(function () {
                        var e = t.bannerAd.style.realWidth,
                            i = t.bannerAd.style.realHeight,
                            r = (o - e) / 2,
                            a = n - i;
                        (t.bannerAd.style.left = r), (t.bannerAd.style.top = a);
                    }),
                    t.bannerAd.onLoad(t.load),
                    t.bannerAd.onError(function (e) {
                        console.error("qqAd banner load error : ", e);
                    });
            }
        }),
        (e.close = function () {
            t.bannerAd && t.bannerAd.hide();
        }),
        (e.destoryAd = function () {
            t.bannerAd && (t.bannerAd.hide(), (t.bannerAd = null));
        }),
        (e.adUnitId = i.BANNER),
        (e.bannerAd = null),
        (t = n([a], e))
    );
})();
o.BannerAd = s;
var c = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function () {
            (t.isReady = !0), console.log("qqAd - video - onLoad - ", t.isReady);
        }),
        (e.onError = function (e) {
            console.log("qqAd - video - onError:", e && e.errCode, e && e.errMsg);
        }),
        (e.onClose = function (e) {
            console.log("qqAd - video - onClose"),
                e && e.isEnded
                    ? (console.log("qqAd - video - onClose - 正常播放结束，可以下发游戏奖励"),
                      console.log("VideoAd.closeAdCallback = ", t.closeAdCallback),
                      "function" == typeof t.closeAdCallback && t.closeAdCallback(!0))
                    : (console.log("qqAd - video - onClose - 播放中途退出，不下发游戏奖励"),
                      "function" == typeof t.closeAdCallback && t.closeAdCallback(!1)),
                setTimeout(function () {
                    (t.openAdCallback = null), (t.closeAdCallback = null);
                }, 10),
                t.videoAd &&
                    (t.videoAd.offLoad(t.onLoad), t.videoAd.offError(t.onError), t.videoAd.offClose(t.onClose));
        }),
        (e.isAdReady = function () {
            return t.isReady;
        }),
        (e.openAd = function (e, o) {
            (t.isReady = !1),
                t.videoAd || (t.videoAd = qq.createRewardedVideoAd({adUnitId: t.adUnitId})),
                t.videoAd.onLoad(t.onLoad),
                t.videoAd.onError(t.onError);
            var n = t.videoAd.load();
            n &&
                n
                    .then(function () {
                        console.log("qqAd - video - preloadAd - 激励视频广告加载成功");
                        var n = t.videoAd.show();
                        n
                            ? (n
                                  .then(function () {
                                      console.log("qqAd - video - openAd - 激励视频广告显示成功"),
                                          "function" == typeof e && e(!0);
                                  })
                                  .catch(function (t) {
                                      console.log("qqAd - video - openAd - 激励视频广告显示失败", t),
                                          "function" == typeof e && e(!1);
                                  }),
                              (t.closeAdCallback = o),
                              t.videoAd.onClose(t.onClose),
                              console.log("设置关闭回调~~~~~~~~~~~~~~"))
                            : (console.log("qqAd - video - openAd - t_ad = null"), "function" == typeof o && o(!1));
                    })
                    .catch(function () {
                        e(!1);
                    });
        }),
        (e.close = function () {}),
        (e.adUnitId = i.VIDEO),
        (e.videoAd = null),
        (e.isReady = !1),
        (e.openAdCallback = null),
        (e.closeAdCallback = null),
        (t = n([a], e))
    );
})();
o.VideoAd = c;
var l = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function () {
            (t.isReady = !0), console.log("qqAd - video - onLoad - ", t.isReady);
        }),
        (e.onError = function (e) {
            console.log("qqAd - video - onError:", e && e.errCode, e && e.errMsg);
        }),
        (e.onClose = function (e) {
            console.log("qqAd - video - onClose"),
                e && e.isEnded
                    ? (console.log("qqAd - video - onClose - 正常播放结束，可以下发游戏奖励"),
                      console.log("InterstitialAd.closeAdCallback = ", t.closeAdCallback),
                      "function" == typeof t.closeAdCallback && t.closeAdCallback(!0))
                    : (console.log("qqAd - video - onClose - 播放中途退出，不下发游戏奖励"),
                      "function" == typeof t.closeAdCallback && t.closeAdCallback(!1)),
                setTimeout(function () {
                    (t.openAdCallback = null), (t.closeAdCallback = null);
                }, 10),
                t.interAd &&
                    (t.interAd.offLoad(t.onLoad), t.interAd.offError(t.onError), t.interAd.offClose(t.onClose));
        }),
        (e.isAdReady = function () {
            return t.isReady;
        }),
        (e.openAd = function (e, o) {
            (t.isReady = !1),
                t.interAd || (t.interAd = qq.createInterstitialAd({adUnitId: t.adUnitId})),
                t.interAd.onLoad(t.onLoad),
                t.interAd.onError(t.onError);
            var n = t.interAd.load();
            n &&
                n
                    .then(function () {
                        console.log("qqAd - inter - preloadAd - 插屏广告加载成功");
                        var n = t.interAd.show();
                        n
                            ? (n
                                  .then(function () {
                                      console.log("qqAd - inter - openAd - 插屏广告显示成功"),
                                          "function" == typeof e && e(!0);
                                  })
                                  .catch(function (t) {
                                      console.log("qqAd - inter - openAd - 插屏广告显示失败", t),
                                          "function" == typeof e && e(!1);
                                  }),
                              (t.closeAdCallback = o),
                              t.interAd.onClose(t.onClose),
                              console.log("设置关闭回调~~~~~~~~~~~~~~"))
                            : (console.log("qqAd - inter - openAd - t_ad = null"), "function" == typeof o && o(!1));
                    })
                    .catch(function () {
                        e(!1);
                    });
        }),
        (e.close = function () {}),
        (e.adUnitId = i.INTERSTITIAL),
        (e.interAd = null),
        (e.isReady = !1),
        (e.openAdCallback = null),
        (e.closeAdCallback = null),
        (t = n([a], e))
    );
})();
o.InterstitialAd = l;
var u = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function () {
            console.log("qqAd BlockAd load success");
        }),
        (e.onError = function (e) {
            console.error("qqAd BlockAd load error : ", e);
        }),
        (e.openAd = function (e) {
            if (!t.reFlAd) {
                var o = qq.getSystemInfoSync();
                (t.reFlAd = qq.createBlockAd({
                    adUnitId: t.adUnitId,
                    style: {left: e.left, top: e.top},
                    size: e.size,
                    orientation: 1 == e.orientation ? "landscape" : "vertical"
                })),
                    t.reFlAd.onResize(function () {
                        var n = t.reFlAd.style.width,
                            i = o.screenWidth - n + 200,
                            r = e.top;
                        (t.reFlAd.style.left = i), (t.reFlAd.style.top = r);
                    }),
                    t.reFlAd.onLoad(t.onLoad),
                    t.reFlAd.onError(t.onError);
            }
            t.reFlAd.show();
        }),
        (e.close = function () {
            t.reFlAd &&
                (t.reFlAd.hide(),
                t.reFlAd.offLoad(t.onLoad),
                t.reFlAd.offError(t.onError),
                t.reFlAd.destroy(),
                (t.reFlAd = null));
        }),
        (e.adUnitId = i.BLOCK),
        (e.reFlAd = null),
        (t = n([a], e))
    );
})();
o.BlockAd = u;
var f = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.log = function (e) {
            console.log(e);
        }),
        (e.getAdClass = function () {
            return null;
        }),
        (e.judgeCanShowSpecialAd = function () {
            var e = new Date().getTime(),
                o = e - t.lastAddBannerTime;
            return (
                console.log("passTime = ", o),
                o > 6e4
                    ? ((t.oneMinShowCount = 1), (t.lastAddBannerTime = e))
                    : t.oneMinShowCount < 2 && (t.oneMinShowCount += 1),
                !0
            );
        }),
        (e.openAd = function () {}),
        (e.openBlockAd = function (e) {
            u.openAd(e);
        }),
        (e.closeBlockAd = function () {
            u.close();
        }),
        (e.closeAd = function (e) {
            var o = t.getAdClass(e);
            o.close && o.close();
        }),
        (e.loadAd = function (e, o) {
            t.getAdClass(e).load(o);
        }),
        (e.getNativeData = function (e) {
            var o = null;
            return this.judgeCanShowSpecialAd() && (o = t.getAdClass(e).getAdDatas()), o;
        }),
        (e.reportAdShow = function (e, o) {
            t.getAdClass(e).reportAdShow(o);
        }),
        (e.reportAdClick = function (e, o) {
            t.getAdClass(e).reportAdClick(o);
        }),
        (e.destoryAd = function (e) {
            t.getAdClass(e).destoryAd();
        }),
        (e.isAdReady = function () {
            return !1;
        }),
        (e.lastAddBannerTime = -1),
        (e.oneMinShowCount = 0),
        (t = n([a], e))
    );
})();
o.qqModule = f;
