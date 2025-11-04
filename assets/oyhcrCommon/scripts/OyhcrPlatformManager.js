var e = require;
var t = module;
var r = exports;
var n =
        (this && this.__decorate) ||
        function (e, t, r, n) {
            var i,
                a = arguments.length,
                o = a < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, r)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                o = Reflect.decorate(e, t, r, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (o = (a < 3 ? i(o) : a > 3 ? i(t, r, o) : i(t, r)) || o);
                }
            return a > 3 && o && Object.defineProperty(t, r, o), o;
        },
    i =
        (this && this.__awaiter) ||
        function (e, t, r, n) {
            return new (r || (r = Promise))(function (i, a) {
                function o(e) {
                    try {
                        c(n.next(e));
                    } catch (t) {
                        a(t);
                    }
                }
                function s(e) {
                    try {
                        c(n.throw(e));
                    } catch (t) {
                        a(t);
                    }
                }
                function c(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                          t instanceof r
                              ? t
                              : new r(function (e) {
                                    e(t);
                                })).then(o, s);
                }
                c((n = n.apply(e, t || [])).next());
            });
        },
    a =
        (this && this.__generator) ||
        function (e, t) {
            var r,
                n,
                i,
                a,
                o = {
                    label: 0,
                    sent: function sent() {
                        if (1 & i[0]) throw i[1];
                        return i[1];
                    },
                    trys: [],
                    ops: []
                };
            return (
                (a = {next: s(0), throw: s(1), return: s(2)}),
                "function" == typeof Symbol &&
                    (a[Symbol.iterator] = function () {
                        return this;
                    }),
                a
            );
            function s(e) {
                return function (t) {
                    return c([e, t]);
                };
            }
            function c(a) {
                if (r) throw new TypeError("Generator is already executing.");
                for (; o; ) {
                    try {
                        if (
                            ((r = 1),
                            n &&
                                (i =
                                    2 & a[0]
                                        ? n.return
                                        : a[0]
                                        ? n.throw || ((i = n.return) && i.call(n), 0)
                                        : n.next) &&
                                !(i = i.call(n, a[1])).done)
                        )
                            return i;
                        switch (((n = 0), i && (a = [2 & a[0], i.value]), a[0])) {
                            case 0:
                            case 1:
                                i = a;
                                break;
                            case 4:
                                return o.label++, {value: a[1], done: !1};
                            case 5:
                                o.label++, (n = a[1]), (a = [0]);
                                continue;
                            case 7:
                                (a = o.ops.pop()), o.trys.pop();
                                continue;
                            default:
                                if (!(i = (i = o.trys).length > 0 && i[i.length - 1]) && (6 === a[0] || 2 === a[0])) {
                                    o = 0;
                                    continue;
                                }
                                if (3 === a[0] && (!i || (a[1] > i[0] && a[1] < i[3]))) {
                                    o.label = a[1];
                                    break;
                                }
                                if (6 === a[0] && o.label < i[1]) {
                                    (o.label = i[1]), (i = a);
                                    break;
                                }
                                if (i && o.label < i[2]) {
                                    (o.label = i[2]), o.ops.push(a);
                                    break;
                                }
                                i[2] && o.ops.pop(), o.trys.pop();
                                continue;
                        }
                        a = t.call(e, o);
                    } catch (s) {
                        (a = [6, s]), (n = 0);
                    } finally {
                        r = i = 0;
                    }
                }
                if (5 & a[0]) throw a[1];
                return {value: a[0] ? a[1] : void 0, done: !0};
            }
        };
Object.defineProperty(r, "__esModule", {value: !0});
var o = e("umSDK"),
    s = e("OyhcrGameVar"),
    c = e("OyhcrPlatformConfig"),
    u = cc._decorator,
    l = u.ccclass,
    f =
        (u.property,
        (function () {
            function e() {}
            return (
                (e.InitializationPlatform = function () {
                    return i(this, void 0, void 0, function () {
                        return a(this, function () {
                            switch (
                                ((this.platform = s.default.releasePF),
                                (this.curPlatformSDK = s.default.releasePF_SDK),
                                (this.curPlatformDataAnalysisSDK = s.default.releaseDataAnalysis_SDK),
                                this.platform,
                                this.curPlatform && this.curPlatform.initialization(),
                                this.curPlatformSDK)
                            ) {
                                case c.SDK_TYPE.NONE:
                            }
                            switch (this.curPlatformDataAnalysisSDK) {
                                case c.DATA_ANALYSIS_SDK_TYPE.UM:
                                    o.default.init();
                            }
                            return [2];
                        });
                    });
                }),
                (e.isTest = function () {
                    return this.platform == c.PLATFORM.TEST;
                }),
                (e.isVivo = function () {
                    return this.platform == c.PLATFORM.VIVO;
                }),
                (e.isOppo = function () {
                    return this.platform == c.PLATFORM.OPPO;
                }),
                (e.isQQ = function () {
                    return this.platform == c.PLATFORM.QQ;
                }),
                (e.isTouTiao = function () {
                    return this.platform == c.PLATFORM.TOUTIAO;
                }),
                (e.isWx = function () {
                    return this.platform == c.PLATFORM.WX;
                }),
                (e.haveNativeData = function () {
                    return this.noChannelSDK() && (this.isOppo() || this.isVivo());
                }),
                (e.noChannelSDK = function () {
                    return this.curPlatformSDK == c.SDK_TYPE.NONE;
                }),
                (e.getSDKDebugMode = function () {
                    return this.isTest();
                }),
                (e.getSDKState = function () {
                    var e = !1;
                    switch (this.curPlatformSDK) {
                        case c.SDK_TYPE.NONE:
                            e = !0;
                    }
                    return e;
                }),
                (e.share = function (e) {
                    this.isTest()
                        ? e.success && e.success()
                        : this.curPlatform.share && this.curPlatform.share(e.success, e.fail);
                }),
                (e.showBannerAd = function (e) {
                    if (!this.isTest())
                        switch (this.curPlatformSDK) {
                            case c.SDK_TYPE.NONE:
                                this.curPlatform.showBannerAd && this.curPlatform.showBannerAd(e);
                        }
                }),
                (e.hideBannerAd = function (e) {
                    if (!this.isTest())
                        switch (this.curPlatformSDK) {
                            case c.SDK_TYPE.NONE:
                                this.curPlatform.hideBannerAd(e);
                        }
                }),
                (e.showRewardedVideoAd = function () {}),
                (e.showInsertAd = function (e) {
                    if (!this.isTest())
                        switch (this.curPlatformSDK) {
                            case c.SDK_TYPE.NONE:
                                (this.isTouTiao() || this.isWx() || this.isVivo()) &&
                                    this.curPlatform.showInsertAd &&
                                    this.curPlatform.showInsertAd(e);
                        }
                }),
                (e.postMessageToOpenDataContent = function (e) {
                    this.isTest() ||
                        (this.curPlatform.postMessageToOpenDataContent &&
                            this.curPlatform.postMessageToOpenDataContent(e));
                }),
                (e.eventShow = function () {
                    this.isTest() || (this.curPlatform.eventShow && this.curPlatform.eventShow());
                }),
                (e.eventHide = function () {
                    this.isTest() || (this.curPlatform.eventHide && this.curPlatform.eventHide());
                }),
                (e.login = function (e, t) {
                    !this.isTest() && this.isWx() && this.curPlatform.login && this.curPlatform.login(e, t);
                }),
                (e.judgeAuthorize = function (e, t) {
                    !this.isTest() &&
                        this.isWx() &&
                        this.curPlatform.judgeAuthorize &&
                        this.curPlatform.judgeAuthorize(e, t);
                }),
                (e.deleteBtnUserInfo = function () {
                    !this.isTest() &&
                        this.isWx() &&
                        this.curPlatform.deleteBtnUserInfo &&
                        this.curPlatform.deleteBtnUserInfo();
                }),
                (e.getFriendCloudStorage = function (e) {
                    return i(this, void 0, void 0, function () {
                        return a(this, function (t) {
                            switch (t.label) {
                                case 0:
                                    return this.isTest() ? [2] : [4, this.curPlatform.getFriendCloudStorage];
                                case 1:
                                    return [2, t.sent() && this.curPlatform.getFriendCloudStorage(e)];
                            }
                        });
                    });
                }),
                (e.getUserCloudStorage = function (e) {
                    return i(this, void 0, void 0, function () {
                        return a(this, function (t) {
                            switch (t.label) {
                                case 0:
                                    return this.isTest() ? [2] : [4, this.curPlatform.getUserCloudStorage];
                                case 1:
                                    return [2, t.sent() && this.curPlatform.getUserCloudStorage(e)];
                            }
                        });
                    });
                }),
                (e.getGroupShareTicket = function () {
                    if (!this.isTest() && this.isWx())
                        return this.curPlatform.getGroupShareTicket && this.curPlatform.getGroupShareTicket();
                }),
                (e.setUserCloudStorage = function (e) {
                    this.isTest() || (this.curPlatform.setUserCloudStorage && this.curPlatform.setUserCloudStorage(e));
                }),
                (e.getNativeAdData = function (e) {
                    return this.haveNativeData()
                        ? (this.isVivo() || this.isOppo(), this.curPlatform.getNativeAdData(e))
                        : null;
                }),
                (e.clickNativeAd = function (e, t) {
                    this.haveNativeData() && this.curPlatform.clickNativeAd && this.curPlatform.clickNativeAd(null, t);
                }),
                (e.reportAdShow = function (e, t) {
                    this.haveNativeData() &&
                        (this.isVivo() || this.isOppo(),
                        this.curPlatform.reportAdShow && this.curPlatform.reportAdShow(null, t));
                }),
                (e.createNativeAd = function (e) {
                    this.haveNativeData() && this.curPlatform.createNativeAd && this.curPlatform.createNativeAd(e);
                }),
                (e.destroyNativeAD = function () {
                    this.haveNativeData() && this.curPlatform.destroyNativeAD && this.curPlatform.destroyNativeAD();
                }),
                (e.destroyNativeAdNode = function () {
                    this.haveNativeData() &&
                        this.curPlatform.destroyNativeAdNode &&
                        this.curPlatform.destroyNativeAdNode();
                }),
                (e.shareScreen = function (e) {
                    this.isTouTiao() && this.curPlatform.shareScreen && this.curPlatform.shareScreen(e);
                }),
                (e.recorderScreen = function (e) {
                    if (this.isTouTiao())
                        switch (e) {
                            case 0:
                                this.curPlatform.startRecorder && this.curPlatform.startRecorder();
                                break;
                            case 1:
                                this.curPlatform.pauseRecorder && this.curPlatform.pauseRecorder();
                                break;
                            case 2:
                                this.curPlatform.resumeRecorder && this.curPlatform.resumeRecorder();
                                break;
                            case 3:
                                this.curPlatform.stopRecorder && this.curPlatform.stopRecorder();
                        }
                }),
                (e.isRecorderScreenSuccess = function () {
                    if (this.isTouTiao())
                        return this.curPlatform.isRecorderSuccess && this.curPlatform.isRecorderSuccess();
                }),
                (e.openAwemeUserProfile = function () {
                    if (this.isTouTiao())
                        return this.curPlatform.openAwemeUserProfile && this.curPlatform.openAwemeUserProfile();
                }),
                (e.reportAnalytics = function (e, t) {
                    if ((void 0 === t && (t = {}), this.isTouTiao()))
                        return this.curPlatform.reportAnalytics && this.curPlatform.reportAnalytics(e, t);
                }),
                (e.isNotShowBannerAd = function () {
                    if (!this.haveNativeData()) return !1;
                    var e = !0;
                    return this.curPlatform.isNotShowBannerAd && (e = this.curPlatform.isNotShowBannerAd()), e;
                }),
                (e.reportMonitor = function () {
                    this.isOppo() && this.curPlatform.reportMonitor && this.curPlatform.reportMonitor();
                }),
                (e.playGamePortalAd = function () {
                    this.isOppo() && this.curPlatform.playGamePortalAd && this.curPlatform.playGamePortalAd();
                }),
                (e.showNormalBannerAd = function (e) {
                    !this.isTest() &&
                        this.haveNativeData() &&
                        (this.isVivo()
                            ? this.curPlatform.showNormalBannerAd && this.curPlatform.showNormalBannerAd(e)
                            : this.isOppo() &&
                              this.curPlatform.showNormalBannerAd &&
                              this.curPlatform.showNormalBannerAd(e));
                }),
                (e.hideNromalBannerAd = function (e) {
                    !this.isTest() &&
                        this.haveNativeData() &&
                        (this.isVivo()
                            ? this.curPlatform.hideNromalBannerAd && this.curPlatform.hideNromalBannerAd(e)
                            : this.isOppo() &&
                              this.curPlatform.hideNromalBannerAd &&
                              this.curPlatform.hideNromalBannerAd(e));
                }),
                (e.showNormalInsertAd = function () {
                    !this.isTest() &&
                        this.haveNativeData() &&
                        (this.isVivo()
                            ? this.curPlatform.showNormalInsertAd && this.curPlatform.showNormalInsertAd()
                            : this.isOppo() &&
                              this.curPlatform.showNormalInsertAd &&
                              this.curPlatform.showNormalInsertAd());
                }),
                (e.loadNativeADData = function () {
                    return i(this, void 0, void 0, function () {
                        var e;
                        return a(this, function (t) {
                            switch (t.label) {
                                case 0:
                                    return this.isTest() || !this.haveNativeData()
                                        ? [2]
                                        : ((e = null),
                                          this.isVivo() || this.isOppo(),
                                          [4, this.curPlatform.loadNativeADData]);
                                case 1:
                                    return t.sent() && this.curPlatform.loadNativeADData(e), [2];
                            }
                        });
                    });
                }),
                (e.destroyNativeADData = function (e, t) {
                    void 0 === t && (t = !1),
                        !this.isTest() &&
                            this.haveNativeData() &&
                            (this.isVivo() || this.isOppo(),
                            this.curPlatform.destroyNativeADData && this.curPlatform.destroyNativeADData(null, t));
                }),
                (e.showInnerInterstitialNative = function (e) {
                    if (this.isTest() || !this.haveNativeData()) return null;
                    this.curPlatform.showInnerInterstitialNative && this.curPlatform.showInnerInterstitialNative(e);
                }),
                (e.hideInnerInterstitialNative = function () {
                    !this.isTest() &&
                        this.haveNativeData() &&
                        this.curPlatform.hideInnerInterstitialNative &&
                        this.curPlatform.hideInnerInterstitialNative();
                }),
                (e.supportGameBox = function () {
                    return !(this.isTest() || (!this.isOppo() && !this.isVivo())) && this.curPlatform.supportGameBox();
                }),
                (e.supportGameBanner = function () {
                    return (
                        !(this.isTest() || (!this.isOppo() && !this.isVivo())) && this.curPlatform.supportGameBanner()
                    );
                }),
                (e.showGameBoxBanner = function () {
                    (this.isOppo() || this.isVivo()) &&
                        this.curPlatform.showGameBoxBanner &&
                        this.curPlatform.showGameBoxBanner();
                }),
                (e.hideGameBoxBanner = function () {
                    (this.isOppo() || this.isVivo()) &&
                        this.curPlatform.hideGameBoxBanner &&
                        this.curPlatform.hideGameBoxBanner();
                }),
                (e.showPortalBox = function () {
                    (this.isOppo() || this.isVivo()) &&
                        this.curPlatform.showPortalBox &&
                        this.curPlatform.showPortalBox();
                }),
                (e.addShortCut = function (e) {
                    this.isTest() || (this.curPlatform.addShortCut && this.curPlatform.addShortCut(e));
                }),
                (e.checkIsAddShortCut = function (e) {
                    this.isTest() || (this.curPlatform.checkIsAddShortCut && this.curPlatform.checkIsAddShortCut(e));
                }),
                (e.showCustomAd = function (e) {
                    this.isTest() || (this.curPlatform.showCustomAd && this.curPlatform.showCustomAd(e));
                }),
                (e.hideCustomAd = function () {
                    this.isTest() || (this.curPlatform.hideCustomAd && this.curPlatform.hideCustomAd());
                }),
                (e.compareVersion = function (e) {
                    if (!this.isTest()) {
                        var t = !1;
                        return this.curPlatform.compareVersion && (t = this.curPlatform.compareVersion(e)), t;
                    }
                }),
                (e.addDeskTop = function (e) {
                    if (!this.isTest())
                        switch (this.curPlatformSDK) {
                            case c.SDK_TYPE.NONE:
                                this.addShortCut(e);
                        }
                }),
                (e.quitGame = function (e) {
                    this.isTest() || (this.curPlatform.quitGame && this.curPlatform.quitGame(e));
                }),
                (e.vibrateShort = function (e) {
                    this.isTest() || (this.curPlatform.vibrateShort && this.curPlatform.vibrateShort(e));
                }),
                (e.trackEvent = function (e, t) {
                    switch ((void 0 === t && (t = {}), this.curPlatformDataAnalysisSDK)) {
                        case c.DATA_ANALYSIS_SDK_TYPE.UM:
                            o.default.trackEvent(e, t);
                            break;
                        case c.DATA_ANALYSIS_SDK_TYPE.NONE:
                            this.isTouTiao() && this.reportAnalytics(e, t);
                    }
                }),
                (e.isH5 = !0),
                (e.sdkDebugMode = !1),
                (e.curPlatform = null),
                (e.curPlatformSDK = null),
                (e.platform = null),
                (e.curPlatformDataAnalysisSDK = c.DATA_ANALYSIS_SDK_TYPE.NONE),
                n([l], e)
            );
        })());
r.default = f;
