var e = require;
var t = module;
var o = e("UtilLog"),
    n = e("UtilWX"),
    i = e("UtilTT"),
    r = {UNKNOWN: 1e3, WEB: 1001, PHONE: 1002, PC: 1003, LITTLE_GAME: 1004},
    a = {
        UNKNOWN: 0,
        WEB: 1,
        H5: 2,
        NATIVE_ANDROID: 3,
        NATIVE_IOS: 4,
        GOOGLE_INSTANT_APP: 10,
        FACEBOOK: 11,
        WECHAT_GAME: 12,
        QQ_PLAY: 13,
        BAI_DU_GAME: 14,
        TOU_TIAO_GAME: 15,
        QQ_LITTLE: 16,
        OPPO_QUICK_GAME: 100,
        VIVO_QUICK_GAME: 101,
        HUA_WEI_QUICK_GAME: 102,
        MI_QUICK_GAME: 103
    },
    s = {LOGINING: 0, SUCCESS: 1, FAIL: 2},
    c = {
        PLATFORM_ID: r,
        CHANNEL_ID: a,
        LOGIN_STATUS: s,
        _mIsShowLogs: !1,
        _mNumPlatformID: r.UNKNOWN,
        _mNumChannelID: a.UNKNOWN,
        _mNumLoginStatus: s.LOGIN_FAIL,
        _mSystemInfo: {},
        _mIsInited: !1,
        _mIsLogined: !1,
        _mBtnWXLogin: null,
        init: function init() {
            this._mIsInited || (this._initPlatformAndChannel(), this._initSystemInfo(), (this._mIsInited = !0));
        },
        _initPlatformAndChannel: function _initPlatformAndChannel() {
            if (
                (cc.sys.platform == cc.sys.WIN32
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - WIN32"),
                      (this._mNumPlatformID = r.PC),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.LINUX
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - LINUX"),
                      (this._mNumPlatformID = r.PC),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.MACOS
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - MACOS"),
                      (this._mNumPlatformID = r.PC),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.ANDROID
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - ANDROID"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.NATIVE_ANDROID))
                    : cc.sys.platform == cc.sys.IPHONE
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - IPHONE"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.NATIVE_IOS))
                    : cc.sys.platform == cc.sys.IPAD
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - IPAD"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.NATIVE_IOS))
                    : cc.sys.platform == cc.sys.BLACKBERRY
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - BLACKBERRY"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.UNKNOWN))
                    : cc.sys.platform == cc.sys.NACL
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - NACL"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.UNKNOWN))
                    : cc.sys.platform == cc.sys.EMSCRIPTEN
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - EMSCRIPTEN"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.UNKNOWN))
                    : cc.sys.platform == cc.sys.TIZEN
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - TIZEN"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.UNKNOWN))
                    : cc.sys.platform == cc.sys.WINRT
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - WINRT"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.UNKNOWN))
                    : cc.sys.platform == cc.sys.WP8
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - WP8"),
                      (this._mNumPlatformID = r.PHONE),
                      (this._mNumChannelID = a.UNKNOWN))
                    : cc.sys.platform == cc.sys.MOBILE_BROWSER
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - MOBILE_BROWSER"),
                      (this._mNumPlatformID = r.WEB),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.DESKTOP_BROWSER
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - DESKTOP_BROWSER"),
                      (this._mNumPlatformID = r.WEB),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.EDITOR_PAGE
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - EDITOR_PAGE"),
                      (this._mNumPlatformID = r.WEB),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.EDITOR_CORE
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - EDITOR_CORE"),
                      (this._mNumPlatformID = r.WEB),
                      (this._mNumChannelID = a.WEB))
                    : cc.sys.platform == cc.sys.WECHAT_GAME
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - WECHAT_GAME"),
                      (this._mNumPlatformID = r.LITTLE_GAME),
                      (this._mNumChannelID = a.WECHAT_GAME))
                    : cc.sys.platform == cc.sys.QQ_PLAY
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - QQ_PLAY"),
                      (this._mNumPlatformID = r.LITTLE_GAME),
                      (this._mNumChannelID = a.QQ_PLAY))
                    : cc.sys.platform == cc.sys.FB_PLAYABLE_ADS
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - FB_PLAYABLE_ADS"),
                      (this._mNumPlatformID = r.LITTLE_GAME),
                      (this._mNumChannelID = a.FACEBOOK))
                    : cc.sys.platform == cc.sys.UNKNOWN
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - UNKNOWN"),
                      (this._mNumPlatformID = r.UNKNOWN),
                      (this._mNumChannelID = a.UNKNOWN))
                    : (o.logInfo("UtilPlatform - initPlatformAndChannel  - OTHER UNKNOWN"),
                      (this._mNumPlatformID = r.UNKNOWN),
                      (this._mNumChannelID = a.UNKNOWN)),
                "object" == (typeof tt === "undefined" ? "undefined" : typeof tt))
            )
                o.logInfo("UtilPlatform - initPlatformAndChannel  - TOU_TIAO_GAME"),
                    (this._mNumPlatformID = r.LITTLE_GAME),
                    (this._mNumChannelID = a.TOU_TIAO_GAME);
            else if (
                "object" == (typeof wx === "undefined" ? "undefined" : typeof wx) ||
                cc.sys.platform === cc.sys.WECHAT_GAME
            )
                o.logInfo("UtilPlatform - initPlatformAndChannel  - WECHAT_GAME"),
                    (this._mNumPlatformID = r.LITTLE_GAME),
                    (this._mNumChannelID = a.WECHAT_GAME);
            else if ("object" == (typeof qg === "undefined" ? "undefined" : typeof qg)) {
                var e = qg.getProvider();
                console.log("provider is " + e),
                    "OPPO" === e
                        ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - OPPO_QUICK_GAME"),
                          (this._mNumChannelID = a.OPPO_QUICK_GAME))
                        : "vivo" === e &&
                          (o.logInfo("UtilPlatform - initPlatformAndChannel  - VIVO_QUICK_GAME"),
                          (this._mNumChannelID = a.VIVO_QUICK_GAME)),
                    (this._mNumPlatformID = r.LITTLE_GAME);
            } else
                "object" == (typeof qq === "undefined" ? "undefined" : typeof qq)
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - QQ_LITTLE"),
                      (this._mNumPlatformID = r.LITTLE_GAME),
                      (this._mNumChannelID = a.QQ_LITTLE))
                    : "object" == (typeof swan === "undefined" ? "undefined" : typeof swan)
                    ? (o.logInfo("UtilPlatform - initPlatformAndChannel  - BAI_DU_GAME"),
                      (this._mNumPlatformID = r.LITTLE_GAME),
                      (this._mNumChannelID = a.BAI_DU_GAME))
                    : o.logInfo("UtilPlatform - initPlatformAndChannel  - not enter 2nd jumpment.");
        },
        _initSystemInfo: function _initSystemInfo() {
            this._mNumChannelID == a.WECHAT_GAME && (this._mSystemInfo = n.getSystemInfoSync());
        },
        getSystemInfo: function getSystemInfo() {
            return this._mSystemInfo;
        },
        getPlatformId: function getPlatformId() {
            return this._mNumPlatformID;
        },
        getChannelId: function getChannelId() {
            return this._mNumChannelID;
        },
        getLoginType: function getLoginType() {
            return this._mNumLoginStatus;
        },
        getPromoteItem: function getPromoteItem(e, t) {
            void 0 === t && (t = function t() {}), ly.getPromoteItem(e, t);
        },
        showToast: function showToast(e, t, o) {
            void 0 === t && (t = null), void 0 === o && (o = !0);
        },
        isLoginSuccess: function isLoginSuccess() {
            return console.log("UtilPlatform - isLoginSuccess:", this._mIsLogined), this._mIsLogined;
        },
        login: function login(e) {
            var t = this,
                n = function o() {
                    var n = ly.getLoginType();
                    (n != s.LOGINING && n != s.FAIL) ||
                        ly.login(function (n) {
                            n
                                ? ((t._mIsLogined = !0),
                                  (t._mNumLoginStatus = s.SUCCESS),
                                  ly.showToast("登录成功，离线用户数据已同步！"),
                                  "function" == typeof e && e())
                                : setTimeout(function () {
                                      o();
                                  }, 6e4);
                        });
                };
            (t._mNumLoginStatus = ly.getLoginType()),
                (t._mNumLoginStatus != s.LOGINING && this._mNumLoginStatus != s.FAIL) ||
                    (ly &&
                        "function" == typeof ly.login &&
                        ly.login(function (r) {
                            r
                                ? ((t._mIsLogined = !0),
                                  (t._mNumLoginStatus = s.SUCCESS),
                                  "function" == typeof e && e())
                                : ((t._mNumLoginStatus = s.FAIL),
                                  t._mNumChannelID === a.WECHAT_GAME
                                      ? (t.showToast("登录失败，当前为离线模式"), n())
                                      : ly &&
                                        "function" == typeof ly.loginGuest &&
                                        ly.loginGuest(function () {
                                            o.logTrace("UtilPlatform - login - loginGuest"),
                                                "function" == typeof e && e();
                                        })),
                                ly.checkThirdAuthUserInfo(function (o) {
                                    o ||
                                        t._mNumChannelID === a.WECHAT_GAME ||
                                        (t._mNumChannelID === a.TOU_TIAO_GAME &&
                                            i.authorize({
                                                scope: "scope.userInfo",
                                                success: function success() {
                                                    (t._mIsLogined = !0),
                                                        ly &&
                                                            "function" == typeof ly.getThirdUserInfo &&
                                                            ly.getThirdUserInfo(function () {
                                                                if (ly && "function" == typeof ly.getSelfUser) {
                                                                    var o = ly.getSelfUser();
                                                                    o &&
                                                                        "function" == typeof o.syncThirdUserInfo &&
                                                                        o.syncThirdUserInfo(function () {
                                                                            (t._mNumLoginStatus = s.SUCCESS),
                                                                                "function" == typeof e && e();
                                                                        });
                                                                }
                                                            });
                                                }
                                            }));
                                });
                        }));
        },
        login2: function login2(e) {
            var t = this,
                r = function o() {
                    var n = ly.getLoginType();
                    (n != s.LOGINING && n != s.FAIL) ||
                        ly.login(function (n) {
                            n
                                ? ((t._mIsLogined = !0),
                                  (t._mNumLoginStatus = s.SUCCESS),
                                  ly.showToast("登录成功，离线用户数据已同步！"),
                                  "function" == typeof e && e())
                                : setTimeout(function () {
                                      o();
                                  }, 6e4);
                        });
                },
                c = function c() {
                    if (t._mNumChannelID === a.WECHAT_GAME) {
                        if (t._mBtnWXLogin) return;
                        var o = cc.view.getFrameSize(),
                            r = 1080 / o.width,
                            c = {width: 200, height: 60},
                            l = {x: 880, y: 70};
                        (t._mBtnWXLogin = n.createUserInfoButton({
                            type: "text",
                            text: "    ",
                            style: {
                                left: o.width / 2 - l.x / r - c.width / 2 / r,
                                top: o.height / 2 - l.y / r - c.height / 2 / r,
                                width: c.width / r,
                                height: c.height / r,
                                lineHeight: 40,
                                backgroundColor: "#00005500",
                                color: "#ffffff",
                                textAlign: "center",
                                fontSize: 16,
                                borderRadius: 4
                            }
                        })),
                            t._mBtnWXLogin.onTap(function () {
                                t._mBtnWXLogin && (t._mBtnWXLogin.destroy(), (t._mBtnWXLogin = null));
                            });
                    } else
                        t._mNumChannelID === a.TOU_TIAO_GAME &&
                            i.authorize({
                                scope: "scope.userInfo",
                                success: function success() {
                                    (t._mIsLogined = !0),
                                        ly &&
                                            "function" == typeof ly.getThirdUserInfo &&
                                            ly.getThirdUserInfo(function () {
                                                if (ly && "function" == typeof ly.getSelfUser) {
                                                    var o = ly.getSelfUser();
                                                    o &&
                                                        "function" == typeof o.syncThirdUserInfo &&
                                                        o.syncThirdUserInfo(function () {
                                                            (t._mNumLoginStatus = s.SUCCESS),
                                                                "function" == typeof e && e();
                                                        });
                                                }
                                            });
                                }
                            });
                };
            (t._mNumLoginStatus = ly.getLoginType()),
                (t._mNumLoginStatus != s.LOGINING && this._mNumLoginStatus != s.FAIL) ||
                    (ly &&
                        "function" == typeof ly.login &&
                        ly.login(function (n) {
                            n
                                ? ((t._mIsLogined = !0),
                                  (t._mNumLoginStatus = s.SUCCESS),
                                  "function" == typeof e && e())
                                : ((t._mNumLoginStatus = s.FAIL),
                                  t._mNumChannelID === a.WECHAT_GAME
                                      ? (t.showToast("登录失败，当前为离线模式"), r())
                                      : ly &&
                                        "function" == typeof ly.loginGuest &&
                                        ly.loginGuest(function () {
                                            o.logTrace("UtilPlatform - login - loginGuest"),
                                                "function" == typeof e && e();
                                        })),
                                ly.checkThirdAuthUserInfo(function (e) {
                                    e || c();
                                });
                        }));
        },
        logout: function logout() {
            ly && "function" == typeof ly.logout && ly.logout();
        },
        isExitGame: function isExitGame() {
            return !(!ly || "function" != typeof ly.isExitGame) && ly.isExitGame();
        },
        openExitGame: function openExitGame(e) {
            void 0 === e && (e = function e() {}), ly && "function" == typeof ly.openExitGame && ly.openExitGame(e);
        }
    };
t.exports = c;
