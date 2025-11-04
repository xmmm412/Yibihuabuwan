var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.OppoModule = void 0);
var n = e("LyConcealAdConfig"),
    i = e("PlaformConfig"),
    r = e("Core"),
    a = e("OppoConstant"),
    s = e("OppoUtils"),
    c = window.qg,
    l = (function () {
        function e() {}
        return (
            (e.init = function () {
                console.log("当前渠道是Oppo  正在初始化中.............."),
                    setTimeout(function () {
                        h.init();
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
                return e == i.AD_NAME.VIDEO && (t = d.isAdReady()), t;
            }),
            (e.openAd = function (e, t, o) {
                if (e == i.AD_NAME.BANNER) f.openAd();
                else if (e == i.AD_NAME.VIDEO) {
                    var a = h.getNativeAdMsg(),
                        s = r.Core.PlatformCtrl.getObtainGameControlValue(n.LyConcealAdConfig.is_showVideoAd);
                    (1 != s && h.reportAnyNativeAd()) || d.openAd(t, o), (1 != s && null != a) || d.openAd(t, o);
                } else e == i.AD_NAME.INTERS && p.openAd(t, o);
            }),
            (e.getNativeAdMsg = function () {
                return h.getNativeAdMsg();
            }),
            (e.reportAllNativeAd = function () {
                h.reportAllNativeAd();
            }),
            (e.checkLoadNativeAd = function () {
                h.checkLoadNativeAd();
            }),
            (e.reportAdShow = function (e) {
                h.reportAdShow(e);
            }),
            (e.reportAdClick = function (e) {
                h.reportAdClick(e);
            }),
            (e.printAllAdConfig = function () {
                console.log(h.adList);
            }),
            (e.getAdConfig = function () {
                return a.OppoConstant.AD_CONFIG;
            }),
            (e.isClickedHide = !1),
            (e.DESK_NODE = null),
            e
        );
    })();
o.OppoModule = l;
var u,
    f = (function () {
        function e() {}
        return (
            (e.load = function () {
                console.log("oppoAd banner load success");
            }),
            (e.openAd = function () {
                if (!e.bannerAd) {
                    console.log("加载banner");
                    var t = c.getSystemInfoSync(),
                        o = t.screenWidth,
                        n = t.screenHeight;
                    (e.bannerAd = c.createBannerAd({adUnitId: e.adUnitId, style: {left: 0, top: n - 100, width: o}})),
                        (e.bannerAd.style.width = o),
                        (e.bannerAd.style.left = (o - e.bannerAd.style.width) / 2),
                        (e.bannerAd.style.top = n - 100),
                        e.bannerAd.onLoad(e.load),
                        e.bannerAd.onError(function (e) {
                            console.error("oppoAd banner load error : ", e);
                        });
                }
                e.bannerAd.onShow(function () {
                    console.log("oppoAd openAd onShow");
                }),
                    e.bannerAd.onHide(function () {
                        e.bannerAd && (e.bannerAd.offShow(), e.bannerAd.offHide(), (e.bannerAd = null));
                    }),
                    e.bannerAd.show();
            }),
            (e.close = function () {
                e.bannerAd && e.bannerAd.hide();
            }),
            (e.destoryAd = function () {
                e.bannerAd && (e.bannerAd.offShow(), e.bannerAd.offHide(), e.bannerAd.hide(), (e.bannerAd = null));
            }),
            (e.adUnitId = a.OppoConstant.AD_AdUnitId.BANNER),
            (e.bannerAd = null),
            e
        );
    })(),
    d = (function () {
        function e() {}
        return (
            (e.onLoad = function () {
                (e.isReady = !0), console.log("oppoAd - video - onLoad - ", e.isReady);
            }),
            (e.onError = function (e) {
                console.log("oppoAd - video - onError:", e && e.errCode, e && e.errMsg);
            }),
            (e.onClose = function (t) {
                console.log("oppoAd - video - onClose"),
                    t && t.isEnded
                        ? (console.log("oppoAd - video - onClose - 正常播放结束，可以下发游戏奖励"),
                          console.log("VideoAd.closeAdCallback = ", e.closeAdCallback),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!0))
                        : (console.log("oppoAd - video - onClose - 播放中途退出，不下发游戏奖励"),
                          "function" == typeof e.closeAdCallback && e.closeAdCallback(!1)),
                    setTimeout(function () {
                        (e.openAdCallback = null), (e.closeAdCallback = null);
                    }, 10),
                    e.videoAd &&
                        (e.videoAd.offLoad(e.onLoad), e.videoAd.offError(e.onError), e.videoAd.offClose(e.onClose));
            }),
            (e.isAdReady = function () {
                return e.isReady;
            }),
            (e.openAd = function (t, o) {
                (e.isReady = !1),
                    e.videoAd ||
                        (console.log(e.adUnitId, "VideoAd.adUnitId激励视频广告加载"),
                        (e.videoAd = c.createRewardedVideoAd({adUnitId: e.adUnitId}))),
                    e.videoAd.onLoad(e.onLoad),
                    e.videoAd.onError(e.onError);
                var n = e.videoAd.load();
                n &&
                    n
                        .then(function () {
                            console.log("oppoAd - video - preloadAd - 激励视频广告加载成功"), (l.isClickedHide = !0);
                            var n = e.videoAd.show();
                            n
                                ? (n
                                      .then(function () {
                                          console.log("oppoAd - video - openAd - 激励视频广告显示成功"),
                                              "function" == typeof t && t(!0);
                                      })
                                      .catch(function (e) {
                                          console.log("oppoAd - video - openAd - 激励视频广告显示失败", e),
                                              "function" == typeof t && t(!1);
                                      }),
                                  (e.closeAdCallback = o),
                                  e.videoAd.onClose(e.onClose),
                                  console.log("设置关闭回调~~~~~~~~~~~~~~"),
                                  console.log("VideoAd.closeAdCallback = ", e.closeAdCallback))
                                : (console.log("oppoAd - video - openAd - t_ad = null"),
                                  "function" == typeof o && o(!1));
                        })
                        .catch(function () {
                            t(!1);
                        });
            }),
            (e.close = function () {}),
            (e.adUnitId = a.OppoConstant.AD_AdUnitId.VIDEO),
            (e.videoAd = null),
            (e.isReady = !1),
            (e.openAdCallback = null),
            (e.closeAdCallback = null),
            e
        );
    })(),
    p = (function () {
        function e() {}
        return (
            (e.isAdReady = function () {
                return !!h.getNativeAdMsg();
            }),
            (e.openAd = function (e, t) {
                var o = h.getNativeAdMsg();
                o && o.DATA && o.DATA.adDatas ? (e(!0), s.OppoUtils.loadInterAdPrefab(o.DATA.adDatas, t)) : e(!1);
            }),
            e
        );
    })();
(function (e) {
    (e[(e.ONSTANDBY = 0)] = "ONSTANDBY"), (e[(e.UNUSE = 1)] = "UNUSE"), (e[(e.READY = 2)] = "READY");
})(u || (u = {}));
var h = (function () {
    function e() {}
    return (
        (e.init = function () {
            for (var t = a.OppoConstant.AD_AdUnitId.NATIVE, o = 0; o < t.length; o++) {
                var n = {
                    TAG: o,
                    UNITID: t[o],
                    AD: null,
                    STATU: u.UNUSE,
                    DATA: {adDatas: null, loadCall: null, errCall: null}
                };
                e.adList[e.adList.length] = n;
            }
            this.loadAllNativeAd(), s.OppoUtils.registerAutoDownload();
        }),
        (e.resetAdListDataByTag = function (t) {
            var o = e.adList[t],
                n = o.AD;
            (o.STATU = u.UNUSE),
                (o.DATA.adDatas = null),
                n && o.DATA.loadCall && (n.offLoad(o.DATA.loadCall), (o.DATA.loadCall = null)),
                n && o.DATA.errCall && (n.offError(o.DATA.errCall), (o.DATA.errCall = null)),
                (e.adList[t] = o);
        }),
        (e.loadAllNativeAd = function () {
            var t = this,
                o = e.adList.map(function (t) {
                    return e.loadNativeAd(t);
                });
            Promise.all(o).then(function () {
                t.reportAllNativeAd();
            });
        }),
        (e.checkLoadNativeAd = function () {
            for (var t = 0; t < e.adList.length; t++) {
                var o = e.adList[t];
                o.STATU == u.UNUSE && this.loadNativeAd(o);
            }
        }),
        (e.reportAllNativeAd = function () {
            for (
                var t = this,
                    o = 1e3 * s.OppoUtils.getDelayTime(),
                    i = r.Core.PlatformCtrl.getObtainGameControlValue(n.LyConcealAdConfig.native_domload),
                    a = 0,
                    c = function c(t) {
                        var n = e.adList[t];
                        n.STATU == u.ONSTANDBY &&
                            a < i &&
                            (console.log("上报一层..............."),
                            (a += 1),
                            e.reportAdShow(n),
                            setTimeout(function () {
                                e.reportAdClick(n), e.resetAdListDataByTag(n.TAG);
                            }, o));
                    },
                    l = 0;
                l < e.adList.length;
                l++
            ) {
                c(l);
            }
            console.log("Native_ADFactory.adList = ", e.adList),
                setTimeout(function () {
                    t.checkLoadNativeAd();
                }, o + 100);
        }),
        (e.reportAnyNativeAd = function () {
            var t = this,
                o = e.getNativeAdMsg(),
                n = !1;
            if (o) {
                var i = 1e3 * s.OppoUtils.getDelayTime();
                e.reportAdShow(o),
                    setTimeout(function () {
                        e.reportAdClick(o), e.resetAdListDataByTag(o.TAG);
                    }, i),
                    (n = !0),
                    setTimeout(function () {
                        t.checkLoadNativeAd();
                    }, i + 100);
            }
            return n;
        }),
        (e.loadNativeAd = function (t) {
            return new Promise(function (o) {
                var n = t.TAG,
                    i = t.AD;
                i || ((i = c.createNativeAd({adUnitId: t.UNITID})), (t.AD = i)),
                    (t.STATU = u.READY),
                    (t.DATA.loadCall = function (i) {
                        (t.STATU = u.ONSTANDBY),
                            (t.DATA.adDatas = i.adList[0]),
                            (e.adList[n] = t),
                            console.log("当前广告加载成功  loadNativeAd adMsg.DATA: ", t.DATA),
                            o(i.adList);
                    }),
                    (t.DATA.errCall = function (t) {
                        console.error("loadNativeAd err : " + t), e.resetAdListDataByTag(n), o(null);
                    }),
                    i.onLoad(t.DATA.loadCall),
                    i.onError(t.DATA.errCall),
                    i.load(),
                    setTimeout(function () {}, 5e3);
            });
        }),
        (e.reportAdShow = function (e) {
            if (e.STATU == u.ONSTANDBY) {
                var t = e.DATA.adDatas.adId;
                e.AD.reportAdShow({adId: t});
            }
        }),
        (e.reportAdClick = function (e) {
            if (e.STATU == u.ONSTANDBY) {
                var t = e.DATA.adDatas.adId;
                e.AD.reportAdClick({adId: t});
            }
        }),
        (e.getNativeAdMsg = function () {
            for (var t = null, o = 0; o < e.adList.length; o++) {
                var n = e.adList[o];
                if (n.STATU == u.ONSTANDBY) {
                    t = n;
                    break;
                }
            }
            return t;
        }),
        (e.adList = []),
        e
    );
})();
