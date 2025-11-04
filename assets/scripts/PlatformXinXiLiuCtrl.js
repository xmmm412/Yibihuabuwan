var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.PlatformXinXiLiuCtrl = void 0);
var n = e("PlaformConfig"),
    i = e("LyUtils"),
    r = e("Core"),
    a = (function () {
        function e() {}
        return (
            (e.init = function () {
                for (var e = [], t = 0; t < arguments.length; t++) {
                    e[t] = arguments[t];
                }
                (this.platform = window.ly),
                    (n.AD_NAME.BANNER = this.AD_NAME.BANNER),
                    (n.AD_NAME.INTERS = this.AD_NAME.INTERS),
                    (n.AD_NAME.VIDEO = this.AD_NAME.VIDEO),
                    this.isExitApp() && cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
                var o = this.platform.getPackageName(),
                    i = this.platform.getVersionName();
                console.log("包名 = ", o),
                    console.log("版本号 = ", i),
                    (this.currMiniAppVersion = i),
                    (this.currMiniAppPackageName = o);
            }),
            (e.getGameAdConfig = function (e, t) {
                if (cc.sys.isBrowser) e && e(null);
                else {
                    var o = {pacName: this.currMiniAppPackageName, version: this.currMiniAppVersion, isNewVersion: 1},
                        n = JSON.stringify(o);
                    r.Core.UtilNet.createHttp.post(
                        "https://gway.leyungame.com/game/ad_game/get_ad_space_config",
                        n,
                        function (o) {
                            if (o.data) {
                                for (var n = o.data.adControl, i = {}, r = 0; r < n.length; r++) {
                                    var a = n[r];
                                    i[a.code] = a;
                                }
                                e && e(i);
                            } else o.http_status, t && t(null);
                        }
                    );
                }
            }),
            (e.isAdReady = function (e) {
                return this.platform.isAdReady(e);
            }),
            (e.openAd = function (e, t, o) {
                e == n.AD_NAME.BANNER
                    ? this.platform.openAd(e, 0, 0, 0, null, null, null, null, null)
                    : e == n.AD_NAME.SPLASH
                    ? this.platform.openAd(e, 0, 0, 0, null, null, null, null, null)
                    : e == n.AD_NAME.VIDEO
                    ? this.showVideoAd(o, function () {
                          i.LyUtils.showToast("暂无广告");
                      })
                    : e == n.AD_NAME.INTERS &&
                      this.showInterAd(o, function () {
                          i.LyUtils.showToast("暂无广告");
                      });
            }),
            (e.showVideoAd = function (e, t) {
                void 0 === e && (e = null),
                    void 0 === t && (t = null),
                    this.isAdReady(n.AD_NAME.VIDEO)
                        ? (console.log("打开视频广告"),
                          this.platform.openAd(
                              n.AD_NAME.VIDEO,
                              0,
                              0,
                              0,
                              function () {},
                              function () {
                                  "function" == typeof t && t();
                              },
                              function (t) {
                                  t.hasReward() ? "function" == typeof e && e(!0) : "function" == typeof e && e(!1);
                              }
                          ))
                        : "function" == typeof t && t();
            }),
            (e.showInterAd = function (e, t, o) {
                void 0 === e && (e = null),
                    void 0 === t && (t = null),
                    void 0 === o && (o = null),
                    console.log("插屏广告_____________"),
                    this.isAdReady(n.AD_NAME.INTERS)
                        ? (console.log("打开插屏广告"),
                          this.platform.openAd(
                              n.AD_NAME.INTERS,
                              0,
                              0,
                              0,
                              function () {},
                              function () {
                                  "function" == typeof t && t();
                              },
                              function (t) {
                                  t.hasReward() ? "function" == typeof e && e(!0) : "function" == typeof e && e(!1);
                              }
                          ))
                        : "function" == typeof e && e(!0);
            }),
            (e.closeAd = function (e) {
                void 0 === e && (e = null), this.platform.closeAd(e);
            }),
            (e.loadExpressAd = function () {}),
            (e.showExpressAd = function (e, t, o) {
                this.platform.openExpressAd(
                    "express",
                    0,
                    0,
                    e,
                    t,
                    (50 / 1080) * 1e3,
                    o,
                    0,
                    function () {
                        console.log("打开原生广告成功");
                    },
                    function () {
                        console.log("打开原生广告失败");
                    },
                    function () {
                        console.log("打开广告成功后关闭");
                    },
                    function () {
                        console.log("打开广告成功后点击的回调");
                    },
                    function () {
                        console.log("打开广告成功后收到奖励的回调");
                    }
                );
            }),
            (e.closeExpressAd = function () {
                this.platform.closeAd("express"), this.loadExpressAd();
            }),
            (e.isExitApp = function () {
                return this.platform.isExitApp();
            }),
            (e.onKeyDown = function (e) {
                switch (e.keyCode) {
                    case cc.macro.KEY.back:
                        this.showExitApp();
                }
            }),
            (e.showExitApp = function () {
                this.platform.showExitApp(function (e) {
                    e && cc.director.end();
                });
            }),
            (e.checkUserType = function () {
                this.platform.requestApi("apply/judge_user/nature", null, 3e4, function (e, t, o) {
                    0 == e && JSON.parse(o).userType;
                });
            }),
            (e.showToast = function (e) {
                this.platform.showToast(e);
            }),
            (e.openUserAgreement = function () {
                this.platform.openUserAgreement();
            }),
            (e.openPrivacyPolicy = function () {
                this.platform.openPrivacyPolicy();
            }),
            (e.ordinaryEvent = function (e) {
                this.platform.analytics.setEvent(e);
            }),
            (e.ordinaryKeyEvent = function (e, t) {
                this.platform && this.platform.analytics && this.platform.analytics.setEvent(e, t);
            }),
            (e.gameLevelEvent = function () {}),
            (e.platform = null),
            (e.currMiniAppVersion = ""),
            (e.currMiniAppPackageName = ""),
            (e.miniAppAdControls = {}),
            (e.AD_NAME = {BANNER: "banner", INTERS: "inters", VIDEO: "video"}),
            e
        );
    })();
o.PlatformXinXiLiuCtrl = a;
