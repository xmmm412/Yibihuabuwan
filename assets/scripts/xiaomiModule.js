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
    (o.xiaomiModule =
        o.NativeIconPic =
        o.NativePic =
        o.InterstitialAd =
        o.Native_ReNineAd =
        o.VideoAd =
        o.BannerAd =
            void 0);
var i,
    r = e("LyConcealAdConfig"),
    a = e("PlaformConfig"),
    s = e("Core"),
    c = e("xiaomiNativePicAd"),
    l = cc._decorator,
    u = l.ccclass;
l.property,
    (function (e) {
        (e.BANNER = "c47c92e2c425953ec7679f7645b1120f"),
            (e.VIDEO = "df7d1953981713c5d759aa2821d00566"),
            (e.INTERSTITIAL = "440c243fba3881c0de6a19e897a25777"),
            (e.NativePic = "cbb116f281dbe9be01eb0c964fee75ef"),
            (e.NativeIconPic = ""),
            (e.Native_ReNineAd = "1b66bd7386e5c35fe126f22b83f26c03");
    })(i || (i = {}));
var f = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.load = function () {
            console.log("qgAd banner load success"), t.bannerAd.show();
        }),
        (e.openAd = function () {
            if (t.bannerAd) t.bannerAd.show();
            else {
                console.log("加载banner");
                var e = qg.getSystemInfoSync().screenWidth;
                (t.bannerAd = qg.createBannerAd({adUnitId: t.adUnitId, style: {left: 0, top: 800, width: e}})),
                    (t.bannerAd.style.width = e),
                    (t.bannerAd.style.left = (e - t.bannerAd.style.width) / 2),
                    t.bannerAd.onLoad(t.load),
                    t.bannerAd.onError(function (e) {
                        console.error("qgAd banner load error : ", e);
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
        (t = n([u], e))
    );
})();
o.BannerAd = f;
var d = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function () {
            (t.isReady = !0), console.log("qgAd - video - onLoad - ", t.isReady);
        }),
        (e.onError = function (e) {
            console.log("qgAd - video - onError:", e && e.errCode, e && e.errMsg);
        }),
        (e.onClose = function (e) {
            console.log("qgAd - video - onClose"),
                e && e.isEnded
                    ? (console.log("qgAd - video - onClose - 正常播放结束，可以下发游戏奖励"),
                      console.log("VideoAd.closeAdCallback = ", t.closeAdCallback),
                      "function" == typeof t.closeAdCallback && t.closeAdCallback(!0))
                    : (console.log("qgAd - video - onClose - 播放中途退出，不下发游戏奖励"),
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
            if (1 == s.Core.PlatformCtrl.getObtainGameControlValue(r.LyConcealAdConfig.is_showVideoAd)) {
                (t.isReady = !1),
                    t.videoAd || (t.videoAd = qg.createRewardedVideoAd({adUnitId: t.adUnitId})),
                    t.videoAd.onLoad(t.onLoad),
                    t.videoAd.onError(t.onError);
                var n = t.videoAd.load();
                n &&
                    n
                        .then(function () {
                            console.log("qgAd - video - preloadAd - 激励视频广告加载成功");
                            var n = t.videoAd.show();
                            n
                                ? (n
                                      .then(function () {
                                          console.log("qgAd - video - openAd - 激励视频广告显示成功"),
                                              "function" == typeof e && e(!0);
                                      })
                                      .catch(function (t) {
                                          console.log("qgAd - video - openAd - 激励视频广告显示失败", t),
                                              "function" == typeof e && e(!1);
                                      }),
                                  (t.closeAdCallback = o),
                                  t.videoAd.onClose(t.onClose),
                                  console.log("设置关闭回调~~~~~~~~~~~~~~"))
                                : (console.log("qgAd - video - openAd - t_ad = null"), "function" == typeof o && o(!1));
                        })
                        .catch(function () {
                            e(!1);
                        });
            } else {
                (t.isReady = !0), e(!0), o(!0);
                var i = _.getAdDatas();
                if (i) {
                    var a = i[0].adId;
                    _.reportAdShow(a);
                    var c = s.Core.PlatformCtrl.obtainGameControlConf(r.LyConcealAdConfig.dealy_times).split("+"),
                        l = parseInt(c[0]),
                        u = parseInt(c[1]),
                        f = Math.random() * (u - l) + l;
                    (f = 0 == f ? Math.random() : f),
                        setTimeout(function () {
                            _.reportAdClick(a),
                                _.load(function () {
                                    console.log("加载原生广告~~~~~");
                                });
                        }, 1e3 * f);
                }
            }
        }),
        (e.close = function () {}),
        (e.adUnitId = i.VIDEO),
        (e.videoAd = null),
        (e.isReady = !1),
        (e.openAdCallback = null),
        (e.closeAdCallback = null),
        (t = n([u], e))
    );
})();
o.VideoAd = d;
var p = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.openAd = function () {
            console.log(t.adUnitId, "Native_ReNineAd.adUnitIdNative_ReNineAd.adUnitId"),
                qg.displayAd({
                    type: 100,
                    upid: t.adUnitId,
                    success: function success(e) {
                        console.log("Native_ReNineAd...displayAd", e);
                    },
                    fail: function fail(e) {
                        console.log("Native_ReNineAd...displayAdfail", e);
                    }
                });
        }),
        (e.closeAd = function () {
            qg.closeAd({
                type: 100,
                success: function success(e) {
                    console.log("Native_ReNineAd...closeAd", e);
                },
                fail: function fail(e) {
                    console.log("Native_ReNineAd...closeAdfailfailfail", e);
                }
            });
        }),
        (e.adUnitId = i.Native_ReNineAd),
        (t = n([u], e))
    );
})();
o.Native_ReNineAd = p;
var h = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function () {
            (t.isReady = !0),
                console.log("qgAd - InterstitialAd - onLoad - ", t.isReady),
                t.interAd.show(),
                (t.isLoading = !1);
            var e = new Date().getTime();
            t.lastShowTime = e;
        }),
        (e.onError = function (e) {
            console.log("qgAd - InterstitialAd - onError:", e && e.errCode, e && e.errMsg),
                "function" == typeof t.closeAdCallback && t.closeAdCallback(!1),
                setTimeout(function () {
                    (t.openAdCallback = null), (t.closeAdCallback = null);
                }, 10),
                (t.isLoading = !1),
                t.interAd && ((t.interAd = null), t.interAd.offError(t.onError), t.interAd.offClose(t.onClose));
        }),
        (e.onClose = function () {
            console.log("qgAd - InterstitialAd - onClose - 正常播放结束，可以下发游戏奖励"),
                "function" == typeof t.closeAdCallback && t.closeAdCallback(!0),
                setTimeout(function () {
                    (t.openAdCallback = null), (t.closeAdCallback = null);
                }, 10),
                t.interAd && (t.interAd = null),
                (t.isLoading = !1);
        }),
        (e.isAdReady = function () {
            return t.isReady;
        }),
        (e.openAd = function (e, o) {
            if (!t.isLoading) {
                var n = new Date().getTime(),
                    i = 1e3 * s.Core.PlatformCtrl.getOnceConcealValue(r.LyConcealAdConfig.inters_interval);
                if (n - t.lastShowTime <= i) return console.log("时间太短"), void ("function" == typeof o && o(!0));
                (t.isReady = !1),
                    (t.isLoading = !0),
                    t.interAd || (t.interAd = qg.createInterstitialAd({adUnitId: t.adUnitId})),
                    t.interAd.onLoad(t.onLoad),
                    t.interAd.onClose(t.onClose),
                    t.interAd.onError(t.onError),
                    (t.closeAdCallback = o);
            }
        }),
        (e.close = function () {}),
        (e.adUnitId = i.INTERSTITIAL),
        (e.interAd = null),
        (e.isReady = !1),
        (e.isLoading = !1),
        (e.openAdCallback = null),
        (e.closeAdCallback = null),
        (e.lastShowTime = -1),
        (t = n([u], e))
    );
})();
o.InterstitialAd = h;
var _ = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function (e) {
            console.log("~~~~~~~~~~~~~  xiaomiAd Native_BigPic 原生广告加载" + JSON.stringify(e.adList)),
                console.log(t.loadCallfunc),
                (t.isReady = !0),
                (t.adDatas = e.adList),
                "function" == typeof t.loadCallfunc && t.loadCallfunc(e.adList),
                (t.isreportAdShow = !1),
                setTimeout(function () {
                    t.loadCallfunc = null;
                }, 100);
            var o = new Date().getTime();
            t.lastShowTime = o;
        }),
        (e.getAdDatas = function () {
            return t.adDatas ? t.adDatas : (t.load(function () {}), null);
        }),
        (e.isAdReady = function () {
            return t.isReady;
        }),
        (e.onError = function (e) {
            console.log("err = ", e),
                "function" == typeof t.loadCallfunc && t.loadCallfunc(null),
                (t.loadCallfunc = null);
        }),
        (e.load = function (e) {
            if ("object" != (typeof qg === "undefined" ? "undefined" : typeof qg) || !qg.createNativeAd)
                return console.log("版本过低"), void ("function" == typeof e && e(null));
            var o = new Date().getTime(),
                n = 1e3 * s.Core.PlatformCtrl.getOnceConcealValue(r.LyConcealAdConfig.express_interval);
            if (o - t.lastShowTime <= n) return console.log("时间太短222"), void ("function" == typeof e && e(null));
            t.destoryAd(),
                t.nativeAd || (t.nativeAd = qg.createNativeAd({adUnitId: t.adUnitId})),
                (t.loadCallfunc = e),
                console.log("xiaomiAd Native_BigPic load"),
                t.nativeAd.onLoad(t.onLoad),
                t.nativeAd.onError(t.onError),
                t.nativeAd.load();
        }),
        (e.reportAdShow = function (e) {
            t.nativeAd &&
                0 == t.isreportAdShow &&
                ((t.isreportAdShow = !0),
                console.log("上报展示~~~~~~~~~~~~~~~~~~~~~"),
                t.nativeAd.reportAdShow({adId: e}));
        }),
        (e.reportAdClick = function (e) {
            t.nativeAd && t.nativeAd.reportAdClick({adId: e});
        }),
        (e.destoryAd = function () {
            t.nativeAd &&
                (t.nativeAd.offError(t.onError),
                t.nativeAd.destroy(),
                (t.adNode = null),
                (t.nativeAd = null),
                (t.adDatas = null),
                (t.isreportAdShow = !1));
        }),
        (e.setAdNode = function (e) {
            t.adNode = e;
        }),
        (e.openAd = function () {
            t.nativeAd && (t.adNode.active = !0);
        }),
        (e.close = function () {
            t.nativeAd && (t.adNode.active = !1);
        }),
        (e.adUnitId = i.NativePic),
        (e.nativeAd = null),
        (e.isReady = !1),
        (e.adDatas = null),
        (e.adNode = null),
        (e.isreportAdShow = !1),
        (e.loadCallfunc = null),
        (e.lastShowTime = -1),
        (t = n([u], e))
    );
})();
o.NativePic = _;
var g = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.onLoad = function (e) {
            console.log("~~~~~~~~~~~~~  xiaomiAd Native_BigPic 原生广告加载" + JSON.stringify(e.adList)),
                (t.isReady = !0),
                (t.adDatas = e.adList[0]),
                "function" == typeof t.loadCallfunc && t.loadCallfunc(e.adList),
                setTimeout(function () {
                    t.loadCallfunc = null;
                }, 100);
        }),
        (e.getAdDatas = function () {
            return t.adDatas ? t.adDatas : null;
        }),
        (e.isAdReady = function () {
            return t.isReady;
        }),
        (e.onError = function (e) {
            console.log("err = ", e), "function" == typeof t.loadCallfunc && this.loadCallfunc(null);
        }),
        (e.load = function (e) {
            if ("object" != (typeof qg === "undefined" ? "undefined" : typeof qg) || !qg.createNativeAd)
                return console.log("版本过低"), void ("function" == typeof e && e(null));
            t.destoryAd(),
                t.nativeAd || (t.nativeAd = qg.createNativeAd({adUnitId: t.adUnitId})),
                (t.loadCallfunc = e),
                console.log("xiaomiAd Native_BigPic load"),
                t.nativeAd.onLoad(t.onLoad),
                t.nativeAd.onError(t.onError),
                t.nativeAd.load();
        }),
        (e.reportAdShow = function (e) {
            t.nativeAd && t.nativeAd.reportAdShow({adId: e});
        }),
        (e.reportAdClick = function (e) {
            t.nativeAd && t.nativeAd.reportAdClick({adId: e});
        }),
        (e.destoryAd = function () {
            t.nativeAd &&
                (t.nativeAd.offError(_.onError),
                t.nativeAd.destroy(),
                (t.adNode = null),
                (t.nativeAd = null),
                (t.adDatas = null));
        }),
        (e.setAdNode = function (e) {
            t.adNode = e;
        }),
        (e.openAd = function () {
            t.nativeAd && (t.adNode.active = !0);
        }),
        (e.close = function () {
            t.nativeAd && (t.adNode.active = !1);
        }),
        (e.adUnitId = i.NativeIconPic),
        (e.nativeAd = null),
        (e.isReady = !1),
        (e.adDatas = null),
        (e.adNode = null),
        (e.loadCallfunc = null),
        (t = n([u], e))
    );
})();
o.NativeIconPic = g;
var m = (function () {
    function e() {}
    var t;
    return (
        (t = e),
        (e.init = function () {
            if (s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.MiQuickGame) {
                var e = s.Core.PlatformCtrl.getObtainGameControlValue(r.LyConcealAdConfig.needLogin);
                "object" == (typeof qg === "undefined" ? "undefined" : typeof qg) &&
                    qg.login &&
                    1 == e &&
                    qg.login({
                        success: function success() {
                            console.log("小米登录成功");
                        },
                        fail: function fail() {
                            console.log("小米登录失败");
                        }
                    }),
                    console.log("加载NativePic~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"),
                    t.loadNativeAd();
            }
        }),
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
        (e.Begindownload = function () {
            var e = _.getAdDatas();
            e &&
                (_.reportAdShow(e[0].adId),
                setTimeout(function () {
                    _.reportAdClick(e[0].adId);
                }, 1e3 * Math.random()));
        }),
        (e.loadInterNaticPicAd = function (e, o) {
            var n = _.getAdDatas();
            if (1 == s.Core.PlatformCtrl.getObtainGameControlValue(r.LyConcealAdConfig.is_showVideoAd) || null == n)
                t.XIAOMI_NATIVE_PIC_AD_NODE && cc.isValid(t.XIAOMI_NATIVE_PIC_AD_NODE)
                    ? ((t.XIAOMI_NATIVE_PIC_AD_NODE.parent = cc.find("Canvas")),
                      t.XIAOMI_NATIVE_PIC_AD_NODE.getComponent(c.default).init(e, o),
                      (t.XIAOMI_NATIVE_PIC_AD_NODE.active = !0))
                    : cc.loader.loadRes("common/channel/xiaomi/xiaomiNativePicAd", cc.Prefab, function (t, n) {
                          if (t) console.error("loadResMsg err:", t.message || t);
                          else {
                              var i = cc.instantiate(n);
                              (i.active = !0),
                                  i.getComponent(c.default).init(e, o),
                                  cc.find("Canvas").addChild(i),
                                  (i.zIndex = 9999);
                          }
                      });
            else {
                "function" == typeof e && e(!0), "function" == typeof o && o(!0);
                var i = _.getAdDatas();
                if (i) {
                    var a = i[0].adId;
                    _.reportAdShow(a);
                    var l = s.Core.PlatformCtrl.obtainGameControlConf(r.LyConcealAdConfig.dealy_times).split("+"),
                        u = parseInt(l[0]),
                        f = parseInt(l[1]),
                        d = Math.random() * (f - u) + u;
                    (d = 0 == d ? Math.random() : d),
                        setTimeout(function () {
                            _.reportAdClick(a),
                                _.load(function () {
                                    console.log("加载原生广告~~~~~");
                                });
                        }, 1e3 * d);
                }
            }
        }),
        (e.isAdReady = function () {
            return !1;
        }),
        (e.closeAd = function () {}),
        (e.loadAd = function (e, o) {
            t.getAdClass(e).load(o);
        }),
        (e.getNativeData = function (e) {
            return 1 == e ? _.getAdDatas() : g.getAdDatas();
        }),
        (e.reportAdShow = function (e, t) {
            1 == e ? _.reportAdShow(t) : g.reportAdShow(t);
        }),
        (e.reportAdClick = function (e, o) {
            1 == e ? (_.reportAdClick(o), t.destoryNativeAd(1)) : (g.reportAdClick(o), t.destoryNativeAd(2));
        }),
        (e.destoryNativeAd = function (e) {
            1 == e ? _.destoryAd() : g.destoryAd();
        }),
        (e.isNativeAdReady = function () {
            return _.getAdDatas();
        }),
        (e.destoryAd = function () {}),
        (e.getScreenSize = function () {
            var e = qg.getSystemInfoSync(),
                t = e.screenWidth,
                o = e.screenHeight;
            return new cc.Size(t, o);
        }),
        (e.loadNativeAd = function (e) {
            void 0 === e &&
                (e = function e() {
                    console.log("加载原生广告成功");
                }),
                _.load(e);
        }),
        (e.lastAddBannerTime = -1),
        (e.oneMinShowCount = 0),
        (e.XIAOMI_NATIVE_PIC_AD_NODE = null),
        (t = n([u], e))
    );
})();
o.xiaomiModule = m;
