var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.ChannelLibContor = void 0);
var n = e("UserMsgManager"),
    i = e("PlaformConfig"),
    r = function r() {
        for (var e = [], t = 0; t < arguments.length; t++) {
            e[t] = arguments[t];
        }
    };
r = console.log;
var a = function a() {
        return cc.sys.os === cc.sys.OS_ANDROID || (r("平台不是Android"), !1);
    },
    s = (function () {
        function e() {}
        return (
            (e.loginNative = function (t) {
                this._onloginCallBack = t;
                var o = !1;
                return (
                    a()
                        ? ((o = jsb.reflection.callStaticMethod(e.classJavaNameOld, "doLogin", "()V")),
                          console.log("-------------doLogin _result:", o))
                        : t({userinfo: 0}),
                    o
                );
            }),
            (e.onLoginedCallBack = function (e) {
                r("onLoginedCallBack__________", JSON.stringify(e)),
                    e && 0 == e.code && e.data && (this.mUserInfos = JSON.parse(e.data)),
                    this._onloginCallBack,
                    this._onloginCallBack(e);
            }),
            (e.doGetUserInfo = function () {
                var e = "";
                return (
                    a() &&
                        ((e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "doGetUserInfo", "()V")),
                        r("-------------\tdoGetUserInfo _result:", JSON.stringify(e))),
                    e
                );
            }),
            (e.onGetVerifiedInfoCallBack = function (e) {
                r("-------- onGetVerifiedInfoCallBack:", JSON.stringify(e)),
                    e.code >= 0
                        ? ((this.mnLoginType = n.LOGIN_TYPE_ENUM.SUCCESS),
                          "function" == typeof this._mInitCallBack
                              ? (r("-------- 认证直接回调"), this._mInitCallBack())
                              : (r("-------- 认证还未回调"), (this.mIsVerified = !0)))
                        : ((this.mnLoginType = n.LOGIN_TYPE_ENUM.FAIL),
                          this.showToast("实名认证失败，3秒后即将退出游戏!"),
                          setTimeout(function () {
                              cc.director.end();
                          }, 3e3));
            }),
            (e.onUserInfoCallBack = function () {}),
            (e.getAdIsReady = function (e, t) {
                var o = !1;
                return (
                    a() &&
                        (e == i.AD_NAME.INTERS
                            ? (o = jsb.reflection.callStaticMethod(
                                  this.classJavaNameOld,
                                  "interstitialIsReady",
                                  "(I)Z",
                                  t
                              ))
                            : e == i.AD_NAME.VIDEO &&
                              (o = jsb.reflection.callStaticMethod(
                                  this.classJavaNameOld,
                                  "rewardVideoIsReady",
                                  "()Z"
                              ))),
                    console.log("getAdIsReady _AdName = ", e, "     ret = ", o),
                    o
                );
            }),
            (e.interstitialAdIsShow = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "interstitialAdIsShow", "()V");
                    console.log("-------------interstitialAdIsShow _result:", e);
                }
            }),
            (e.showBannerAd = function (e) {
                if (a()) {
                    var t = jsb.reflection.callStaticMethod(this.classJavaNameOld, "showBannerAd", "(I)V", e);
                    console.log("-------------showBannerAd _result:", t);
                }
            }),
            (e.closeBannerAd = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "closeBannerAd", "()V");
                    console.log("-------------closeBannerAd _result:", e);
                }
            }),
            (e.showInterstitialAd = function (e, t) {
                if (a()) {
                    (this.mAdInitCallBack[i.AD_NAME.INTERS] = e), (this.mAdCloseCallBack[i.AD_NAME.INTERS] = t);
                    var o = jsb.reflection.callStaticMethod(this.classJavaNameOld, "showInterstitialAd", "(I)V", null);
                    console.log("-------------showInterstitialAd _result:", o);
                }
            }),
            (e.showRewardVideoAd = function (e, t) {
                if (a()) {
                    (this.mAdInitCallBack[i.AD_NAME.VIDEO] = e), (this.mAdCloseCallBack[i.AD_NAME.VIDEO] = t);
                    var o = jsb.reflection.callStaticMethod(this.classJavaNameOld, "showRewardVideoAd", "()V");
                    console.log("-------------showRewardVideoAd _result:", o);
                }
            }),
            (e.loadRewardVideoAd = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "loadRewardVideoAd", "()V");
                    console.log("-------------loadRewardVideoAd _result:", e);
                }
            }),
            (e.showSplashAd = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "showSplashAd", "()V");
                    console.log("-------------showSplashAd _result:", e);
                }
            }),
            (e.onInitCallBack = function (e) {
                r("-------- onInitCallBack:", JSON.stringify(e));
                var t = e.data;
                this.mAdInitCallBack && "function" == typeof this.mAdInitCallBack[t]
                    ? this.mAdInitCallBack[t](!0)
                    : console.error("回调函数是空");
            }),
            (e.onLookedCallBack = function () {}),
            (e.rewardVideoCallback = function (e) {
                r("-------- rewardCallback:", JSON.stringify(e));
                var t = e.code,
                    o = e.data;
                "function" == typeof this.mAdCloseCallBack[o]
                    ? this.mAdCloseCallBack[o](t)
                    : console.error("回调函数是空");
            }),
            (e.loadNativeAd = function (e, t, o, n) {
                if (a()) {
                    var i = jsb.reflection.callStaticMethod(
                        this.classJavaNameOld,
                        "loadNativeAd",
                        "(IIII)V",
                        e,
                        t,
                        o,
                        n
                    );
                    console.log("-------------loadNativeAd _result:", i);
                }
            }),
            (e.closeNativeAd = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "closeNativeAd", "()V");
                    console.log("-------------closeNativeAd _result:", e);
                }
            }),
            (e.showNativeAd = function (e, t, o, n, i) {
                if (a()) {
                    console.log("打开原生广告");
                    var r = jsb.reflection.callStaticMethod(
                        this.classJavaNameOld,
                        "showNativeAd",
                        "(IIIII)V",
                        e,
                        t,
                        o,
                        n,
                        i
                    );
                    console.log("-------------showNativeAd _result:", r);
                }
            }),
            (e.openExpressAd = function (e, t, o, n, i, r) {
                if (a()) {
                    console.log("打开原生广告");
                    var s = jsb.reflection.callStaticMethod(
                        this.classJavaNameOld,
                        "showNativeAd",
                        "(IIIII)V",
                        t,
                        o,
                        n,
                        i,
                        r
                    );
                    console.log("-------------openExpressAd _result:", s);
                }
            }),
            (e.nativeAdIsShow = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "nativeAdIsShow", "()V");
                    console.log("-------------nativeAdIsShow _result:", e);
                }
            }),
            (e.gameLevelEvent = function (e, t, o, n) {
                if (a()) {
                    var i = jsb.reflection.callStaticMethod(
                        this.classJavaName,
                        "gameLevelEvent",
                        "(Ljava/lang/String;IJLjava/lang/String;)V",
                        e,
                        t,
                        o,
                        n
                    );
                    console.log("gameLevelEvent ret : ", i);
                }
            }),
            (e.ordinaryEvent = function (e) {
                if (a()) {
                    var t = jsb.reflection.callStaticMethod(
                        this.classJavaName,
                        "ordinaryEvent",
                        "(Ljava/lang/String;)V",
                        e
                    );
                    console.log("ordinaryEvent ret : ", t);
                }
            }),
            (e.ordinaryKeyEvent = function (e, t) {
                if (a()) {
                    var o = jsb.reflection.callStaticMethod(
                        this.classJavaName,
                        "ordinaryEvent",
                        "(Ljava/lang/String;Ljava/lang/String;)V",
                        e,
                        t
                    );
                    console.log("ordinaryKeyEvent ret : ", o);
                }
            }),
            (e.gameContentShow = function () {
                var t = !1;
                return a() && (t = jsb.reflection.callStaticMethod(e.classJavaName, "gameContentShow", "()V")), t;
            }),
            (e.onPauseMusic = function () {}),
            (e.onResumeMusic = function () {}),
            (e.showToast = function () {
                for (var e = [], t = 0; t < arguments.length; t++) {
                    e[t] = arguments[t];
                }
                if (a()) {
                    for (var o = "", n = 0; n < e.length; n++) {
                        o += e[n];
                    }
                    var i = jsb.reflection.callStaticMethod(
                        this.classJavaName,
                        "showToast",
                        "(Ljava/lang/String;)V",
                        o
                    );
                    r("-------------showToast _result:", i);
                }
            }),
            (e.queryPlatform = function () {
                var e = "web";
                return (
                    a() &&
                        (e = jsb.reflection.callStaticMethod(
                            this.classJavaName,
                            "queryPlatform",
                            "()Ljava/lang/String;"
                        )),
                    e
                );
            }),
            (e.checkMoreGameSwitch = function (e) {
                (this.mMoreGameSwitchCallBack = e),
                    a() && jsb.reflection.callStaticMethod(this.classJavaName, "queryCollectionGameSwitch", "()V");
            }),
            (e.onMoreGameSwitchCallback = function (e) {
                this.mMoreGameSwitchCallBack ? this.mMoreGameSwitchCallBack(e) : console.error("回调函数是空");
            }),
            (e.obtainGameControlConf = function (e, t) {
                var o = t;
                return (
                    a() &&
                        ((o = jsb.reflection.callStaticMethod(
                            this.classJavaNameOld,
                            "obtainGameControlConf",
                            "(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;",
                            e,
                            t
                        )),
                        console.log("obtainGameControlConf ret : ", o)),
                    o
                );
            }),
            (e.openExitGame = function () {
                var e = !1;
                a() &&
                    ((e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "doExit", "()V")),
                    r("-------------openExitGame _result:", e));
            }),
            (e.JumpToOtherpush = function () {
                var e = !1;
                return (
                    a() &&
                        ((e = jsb.reflection.callStaticMethod(this.classJavaNameOld, "jumpLeisureSubject", "()V")),
                        r("-------------jumpLeisureSubject _result:", e)),
                    e
                );
            }),
            (e.openFeedback = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaName, "showFeedback", "()V");
                    r("-------------showUserAgreement _result:", e);
                }
            }),
            (e.openUserAgreement = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaName, "showUserAgreement", "()V");
                    r("-------------showUserAgreement _result:", e);
                }
            }),
            (e.isAgreeUserAgreement = function () {
                var e = !1;
                return (
                    a() &&
                        ((e = jsb.reflection.callStaticMethod(this.classJavaName, "isAgreeUserAgreement", "()Z")),
                        r("-------------isAgreeUserAgreement _result:", e)),
                    e
                );
            }),
            (e.openPrivacyPolicy = function () {
                if (a()) {
                    var e = jsb.reflection.callStaticMethod(this.classJavaName, "showPrivacyPolicy", "()V");
                    r("-------------showPrivacyPolicy _result:", e);
                }
            }),
            (e.isAppMustUserAgreement = function () {
                var e = !0;
                return (
                    a() &&
                        ((e = jsb.reflection.callStaticMethod(this.classJavaName, "isAppMustUserAgreement", "()Z")),
                        r("-------------isAppMustUserAgreement _result:", e)),
                    e
                );
            }),
            (e.getOaid = function () {
                var e = "-1";
                return (
                    a() && (e = jsb.reflection.callStaticMethod(this.classJavaName, "getOaid", "()Ljava/lang/String;")),
                    e
                );
            }),
            (e.classJavaName = "com.leyun.cocosplayer.bridge.FunctionBridgeContainer"),
            (e.classJavaNameOld = "com.leyun.cocosplayer.bridge.BridgeContainer"),
            (e.mnLoginType = n.LOGIN_TYPE_ENUM.INIT),
            (e.mIsVerified = !1),
            (e._onloginCallBack = null),
            (e.mUserInfos = {}),
            (e._mInitCallBack = null),
            (e.mAdInitCallBack = {}),
            (e.mAdCloseCallBack = {}),
            (e.mMoreGameSwitchCallBack = null),
            e
        );
    })();
o.ChannelLibContor = s;
