var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.PlatformChannelCtrl = void 0);
var n = e("PlaformConfig"),
    i = e("ChannelLibContor"),
    r = e("Core"),
    a = e("UserMsgManager"),
    s = (function () {
        function e() {}
        return (
            (e.init = function () {
                for (var e = this, t = [], o = 0; o < arguments.length; o++) {
                    t[o] = arguments[o];
                }
                console.log("PlatformChannelCtrl  init...................."),
                    (this.platform = i.ChannelLibContor),
                    (window.ly = i.ChannelLibContor),
                    setTimeout(function () {
                        e.platform.gameContentShow();
                    }, 500),
                    this.platform.onPauseMusic(function () {}),
                    this.platform.onResumeMusic(function () {});
            }),
            (e.initLyChannel = function (e) {
                var t = this;
                console.log("PlatformChannelCtrl  initLyChannel...................."),
                    this.platform.loginNative(function (o) {
                        var n = "";
                        o &&
                            (console.log("loginNative data", JSON.stringify(o)),
                            o.data && (n = o.data.uid ? o.data.uid : JSON.parse(o.data).uid)),
                            a.UserMsgManager.init("android", n),
                            t.platform.doGetUserInfo(),
                            "function" == typeof e && e();
                    });
            }),
            (e.isAdReady = function (e) {
                return this.platform.getAdIsReady(e, null);
            }),
            (e.openAd = function (e, t, o) {
                e == n.AD_NAME.BANNER
                    ? this.platform.showBannerAd(105)
                    : e == n.AD_NAME.VIDEO
                    ? this.openVideoAd(t, o)
                    : e == n.AD_NAME.INTERS && this.doIntersCall(t, o);
            }),
            (e.openVideoAd = function (e, t) {
                this.platform.showRewardVideoAd(e, function (e) {
                    var o = !1;
                    if (-1 == e)
                        return (
                            console.log("没有广告________________ 1111111111  " + e),
                            void r.Core.LyUtils.showToast("暂无广告")
                        );
                    0 == e
                        ? console.log("没看完广告________________ 22222222  " + e)
                        : (console.log("下发奖励________________ 333333333  " + e), (o = !0)),
                        "function" == typeof t && t(o),
                        console.log("openVideoAd end");
                });
            }),
            (e.doIntersCall = function (e, t) {
                this.platform.showInterstitialAd(e, function (e) {
                    var o = !1;
                    -1 == e
                        ? console.log("inter没有广告________________ 1111111111  " + e)
                        : 0 == e
                        ? console.log("inter没看完广告________________ 22222222  " + e)
                        : (console.log("inter下发奖励________________ 333333333  " + e), (o = !0)),
                        "function" == typeof t && t(o),
                        console.log("doIntersCall end");
                });
            }),
            (e.closeBanner = function (e) {
                e == n.AD_NAME.BANNER && this.platform.closeBannerAd();
            }),
            (e.obtainGameControlConf = function (e) {
                var t = this.platform.obtainGameControlConf(e.name, e.defValue);
                return t || (t = e.defValue), t;
            }),
            (e.loadExpressAd = function () {
                this.platform.loadNativeAd("express", 0, 0, 0, 0);
            }),
            (e.showExpressAd = function (e, t, o) {
                var n = (1e3 - e) / 2;
                this.platform.openExpressAd("express", o, n, e, t, 1);
            }),
            (e.closeExpressAd = function () {
                this.platform.closeNativeAd(), this.loadExpressAd();
            }),
            (e.ordinaryEvent = function (e) {
                !e || e.length <= 0 || this.platform.ordinaryEvent(e);
            }),
            (e.ordinaryKeyEvent = function (e, t) {
                !e || e.length <= 0 || !t || t.length <= 0 || this.platform.ordinaryKeyEvent(e, t);
            }),
            (e.gameLevelEvent = function (e, t, o, n) {
                console.log("gameLevelEvent____", e + "   " + t + "    " + o + "   " + n),
                    this.platform.gameLevelEvent(e, t, o, n);
            }),
            (e.showUserProLayer = function () {
                this.platform.openUserAgreement();
            }),
            (e.showPrivateProLayer = function () {
                this.platform.openPrivacyPolicy();
            }),
            (e.openFeedback = function () {
                this.platform.openFeedback();
            }),
            (e.queryPlatform = function () {
                return this.platform.queryPlatform();
            }),
            (e.platform = null),
            e
        );
    })();
o.PlatformChannelCtrl = s;
