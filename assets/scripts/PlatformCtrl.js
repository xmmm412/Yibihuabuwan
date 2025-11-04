var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.PlatformCtrl = void 0);
var n = e("OppoModule"),
    i = e("qqModule"),
    r = e("ttModule"),
    a = e("wxModule"),
    s = e("xiaomiModule"),
    c = e("PlaformConfig"),
    l = e("LyProbability"),
    u = e("Core"),
    f = e("PlatformChannelCtrl"),
    d = e("PlatformMiniCtrl"),
    p = e("PlatformXinXiLiuCtrl"),
    h = (function () {
        function e() {}
        return (
            (e.init = function (e) {
                var t = this;
                (this.platform = this.initPlatform()),
                    this.getGameAdConfig()
                        .then(function (o) {
                            (t._dynamicData = o), console.log("获取到的数据为：", o), "function" == typeof e && e();
                        })
                        .catch(function () {
                            (t._dynamicData = null),
                                console.warn("没有获取到远程服务器的广告配置"),
                                "function" == typeof e && e();
                        });
            }),
            (e.initPlatform = function () {
                var e = null,
                    t = this.getPlatformType(),
                    o = !0;
                switch (t) {
                    case c.PLATFORM.CHANNEL:
                        (o = !1), (e = f.PlatformChannelCtrl);
                        break;
                    case c.PLATFORM.XINXILIU:
                        (o = !1), (e = p.PlatformXinXiLiuCtrl);
                        break;
                    case c.PLATFORM.QQminiGame:
                        e = i.qqModule;
                        break;
                    case c.PLATFORM.OppoQuickGame:
                        e = n.OppoModule;
                        break;
                    case c.PLATFORM.MiQuickGame:
                        e = s.xiaomiModule;
                        break;
                    case c.PLATFORM.WeChatGame:
                        e = a.wxModule;
                        break;
                    case c.PLATFORM.TouTiaoGame:
                        e = r.ttModule;
                }
                return t != c.PLATFORM.Web && e.init(e), o && d.PlatformMiniCtrl.init(e), e;
            }),
            (e.getPlatformType = function () {
                var t = c.PLATFORM.Web;
                return (
                    e.LIB == c.LIB_TYPE.CHANNEL
                        ? (t = c.PLATFORM.CHANNEL)
                        : e.LIB == c.LIB_TYPE.XINXILIU
                        ? (t = c.PLATFORM.XINXILIU)
                        : "object" == typeof window.qq
                        ? (t = c.PLATFORM.QQminiGame)
                        : "object" == typeof window.qg
                        ? (t =
                              window.qg.getProvider && "OPPO" == window.qg.getProvider()
                                  ? c.PLATFORM.OppoQuickGame
                                  : c.PLATFORM.MiQuickGame)
                        : "object" == typeof window.wx && "object" != typeof window.tt
                        ? (t = c.PLATFORM.WeChatGame)
                        : "object" == typeof window.tt && (t = c.PLATFORM.TouTiaoGame),
                    console.log("当前渠道为： ", t),
                    t
                );
            }),
            (e.getGameAdConfig = function () {
                return new Promise(function (t, o) {
                    e.LIB == c.LIB_TYPE.CHANNEL
                        ? f.PlatformChannelCtrl.initLyChannel(function () {
                              t(null);
                          })
                        : e.LIB == c.LIB_TYPE.XINXILIU
                        ? p.PlatformXinXiLiuCtrl.getGameAdConfig(
                              function (e) {
                                  t(e);
                              },
                              function () {
                                  o();
                              }
                          )
                        : d.PlatformMiniCtrl.getGameAdConfig(
                              function (e) {
                                  t(e);
                              },
                              function () {
                                  o();
                              }
                          );
                });
            }),
            (e.isAdReady = function (e) {
                return !cc.sys.isBrowser && !!this.checkFuncIsExit("isAdReady") && this.platform.isAdReady(e);
            }),
            (e.openBanner = function () {
                return (
                    console.log("调用打开banner"),
                    !cc.sys.isBrowser &&
                        !!this.checkFuncIsExit("openBanner") &&
                        void this.platform.openAd(c.AD_NAME.BANNER)
                );
            }),
            (e.closeBanner = function () {
                return (
                    console.log("调用关闭banner"),
                    !cc.sys.isBrowser &&
                        !!this.checkFuncIsExit("closeBanner") &&
                        void this.platform.closeBanner(c.AD_NAME.BANNER)
                );
            }),
            (e.UpBanner = function (e, t) {
                return (
                    void 0 === e && (e = null),
                    void 0 === t && (t = 0.75),
                    !cc.sys.isBrowser && (this.checkFuncIsExit("UpBanner") ? this.platform.UpBanner(e, t) : void 0)
                );
            }),
            (e.showInterAd = function (t, o, n) {
                if (
                    (void 0 === t && (t = null),
                    void 0 === o && (o = null),
                    void 0 === n && (n = null),
                    !e.IS_DEBUG && !cc.sys.isBrowser)
                )
                    return (
                        !!this.checkFuncIsExit("openAd") &&
                        void this.platform.openAd(c.AD_NAME.INTERS, this.setinitAdCallFunc, t)
                    );
                "function" == typeof t && t(!0);
            }),
            (e.showVideoAd = function (t, o) {
                if ((void 0 === t && (t = null), void 0 === o && (o = null), !e.IS_DEBUG && !cc.sys.isBrowser))
                    return !!this.checkFuncIsExit("openAd") && void this.platform.openAd(c.AD_NAME.VIDEO, o, t);
                "function" == typeof t && t(!0);
            }),
            (e.downloadAd = function (t, o) {
                e.isNativeAdReady() ? ("function" == typeof t && t(!0), this.Begindownload()) : this.showVideoAd(t, o);
            }),
            (e.Begindownload = function () {
                return !cc.sys.isBrowser && !!this.checkFuncIsExit("Begindownload") && this.platform.Begindownload();
            }),
            (e.isNativeAdReady = function () {
                return (
                    !cc.sys.isBrowser && !!this.checkFuncIsExit("isNativeAdReady") && this.platform.isNativeAdReady()
                );
            }),
            (e.openAd = function (t, o, n) {
                cc.sys.isBrowser || e.IS_DEBUG
                    ? "function" == typeof n && n(!0)
                    : t == c.AD_NAME.VIDEO
                    ? this.showVideoAd(n, function () {
                          o(!1);
                      })
                    : t == c.AD_NAME.INTERS &&
                      this.showInterAd(n, function () {
                          o(!1);
                      });
            }),
            (e.openConcealAd = function (e, t, o, n, i) {
                void 0 === t && (t = null),
                    void 0 === o && (o = null),
                    void 0 === n && (n = null),
                    void 0 === i && (i = null);
                var r = this.obtainGameControlConf(e);
                console.log("adConfig = ", r);
                var a = r.split("+"),
                    s = a[0],
                    c = a[1];
                if (l.LyProbability.getResult(e.name, parseInt(c))) {
                    if (("function" == typeof n && n(!0), "0" == s)) "function" == typeof t && t(!0);
                    else if ("1" == s) {
                        var u = i && i.interAdType ? i.interAdType : null;
                        this.showInterAd(t, o, u);
                    } else "2" == s ? this.showVideoAd(t, o) : "3" == s && this.downloadAd(t, o);
                } else "function" == typeof n && n(!1), "function" == typeof t && t(!0);
            }),
            (e.obtainGameControlConf = function (t) {
                var o = t.name,
                    n = t.defValue;
                return (
                    e.LIB == c.LIB_TYPE.CHANNEL
                        ? (n = this.platform.obtainGameControlConf(t))
                        : this._dynamicData && this._dynamicData[o] && (n = this._dynamicData[o].value),
                    n
                );
            }),
            (e.getObtainGameControlValue = function (e) {
                var t = this.obtainGameControlConf(e),
                    o = 0;
                if (t)
                    try {
                        o = parseInt(t);
                    } catch (n) {}
                return console.log("getObtainGameControlValue", o), o;
            }),
            (e.getNativeData = function (e, t) {
                return (
                    void 0 === t && (t = function t() {}),
                    this.checkFuncIsExit("getNativeData") ? this.platform.getNativeData(e) : null
                );
            }),
            (e.reportAdClick = function (e, t) {
                return this.checkFuncIsExit("reportAdClick") ? this.platform.reportAdClick(e, t) : null;
            }),
            (e.reportAdShow = function (e, t) {
                return this.checkFuncIsExit("reportAdShow") ? this.platform.reportAdShow(e, t) : null;
            }),
            (e.loadExpressAd = function () {
                return !!this.checkFuncIsExit("loadExpressAd") && this.platform.loadExpressAd();
            }),
            (e.showExpressAd = function (t, o, n) {
                if (!this.checkFuncIsExit("showExpressAd")) return !1;
                e._isExpressAdShow ||
                    (console.log("打开原生广告x"), (e._isExpressAdShow = !0), this.platform.showExpressAd(t, o, n));
            }),
            (e.closeExpressAd = function () {
                if (!this.checkFuncIsExit("closeExpressAd")) return !1;
                e._isExpressAdShow &&
                    (console.log("关闭原生广告x"), (e._isExpressAdShow = !1), this.platform.closeExpressAd());
            }),
            (e.checkFuncIsExit = function (e) {
                var t = !0;
                return (
                    (this.platform && this.platform[e]) ||
                        ((t = !1), console.log("wwwwwwwwww____fail 当前渠道调用方法不存在 ", e)),
                    t
                );
            }),
            (e.setinitAdCallFunc = function (e) {
                e || u.Core.LyUtils.showToast("暂无广告");
            }),
            (e.checkIsVideo = function (t) {
                return "2" == e.obtainGameControlConf(t).split("+")[0];
            }),
            (e.showUserProLayer = function () {
                e.LIB == c.LIB_TYPE.MINI
                    ? d.PlatformMiniCtrl.showUserProLayer()
                    : this.checkFuncIsExit("showUserProLayer") && this.platform.showUserProLayer();
            }),
            (e.showPrivateProLayer = function () {
                e.LIB == c.LIB_TYPE.MINI
                    ? d.PlatformMiniCtrl.showPrivateProLayer()
                    : this.checkFuncIsExit("showPrivateProLayer") && this.platform.showPrivateProLayer();
            }),
            (e.showProtocalUI = function (t) {
                e.LIB == c.LIB_TYPE.MINI || (this.checkFuncIsExit("showProtocalUI") && this.platform.showProtocalUI(t));
            }),
            (e.openFeedback = function () {
                e.LIB == c.LIB_TYPE.MINI || (this.checkFuncIsExit("openFeedback") && this.platform.openFeedback());
            }),
            (e.openRecord = function () {
                if (!this.checkFuncIsExit("openRecord")) return !1;
                this.platform.openRecord();
            }),
            (e.stopRecord = function (e) {
                if ((void 0 === e && (e = !1), !this.checkFuncIsExit("stopRecord"))) return !1;
                this.platform.stopRecord(e);
            }),
            (e.pauseRecord = function () {
                if (!this.checkFuncIsExit("pauseRecord")) return !1;
                this.platform.pauseRecord();
            }),
            (e.resumeRecord = function () {
                if (!this.checkFuncIsExit("resumeRecord")) return !1;
                this.platform.resumeRecord();
            }),
            (e.ordinaryEvent = function (e) {
                this.checkFuncIsExit("ordinaryEvent") && this.platform.ordinaryEvent(e);
            }),
            (e.gameLevelEvent = function (e, t, o, n) {
                this.checkFuncIsExit("gameLevelEvent") && this.platform.gameLevelEvent(e, t, o, n);
            }),
            (e.ordinaryKeyEvent = function (e, t) {
                this.checkFuncIsExit("ordinaryKeyEvent") && this.platform.ordinaryKeyEvent(e, t);
            }),
            (e.LIB = c.LIB_TYPE.MINI),
            (e.platform = null),
            (e._dynamicData = null),
            (e.IS_DEBUG = !1),
            (e._isExpressAdShow = !1),
            e
        );
    })();
o.PlatformCtrl = h;
