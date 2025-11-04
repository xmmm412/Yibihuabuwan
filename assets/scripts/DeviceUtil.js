var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.getSafeAreaRect = function () {
            return cc.sys.getSafeAreaRect();
        }),
        Object.defineProperty(e, "platform", {
            get: function get() {
                return cc.sys.platform;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "os", {
            get: function get() {
                return cc.sys.os;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isAndroid", {
            get: function get() {
                return cc.sys.platform === cc.sys.ANDROID;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isNative", {
            get: function get() {
                return cc.sys.isNative;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isBrowser", {
            get: function get() {
                return cc.sys.isBrowser;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isMobile", {
            get: function get() {
                return cc.sys.isMobile;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isIPhone", {
            get: function get() {
                return cc.sys.platform === cc.sys.IPHONE;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isIPad", {
            get: function get() {
                return cc.sys.platform === cc.sys.IPAD;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isMobileBrowser", {
            get: function get() {
                return cc.sys.platform === cc.sys.MOBILE_BROWSER;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isDesktopBrowser", {
            get: function get() {
                return cc.sys.platform === cc.sys.DESKTOP_BROWSER;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isWeChat", {
            get: function get() {
                return cc.sys.platform === cc.sys.WECHAT_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isQQPlay", {
            get: function get() {
                return cc.sys.platform === cc.sys.QQ_PLAY;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isByteDance", {
            get: function get() {
                return cc.sys.platform === cc.sys.BYTEDANCE_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isBaidu", {
            get: function get() {
                return cc.sys.platform === cc.sys.BAIDU_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isVivo", {
            get: function get() {
                return cc.sys.platform === cc.sys.VIVO_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isOPPO", {
            get: function get() {
                return cc.sys.platform === cc.sys.OPPO_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isXiaomi", {
            get: function get() {
                return cc.sys.platform === cc.sys.XIAOMI_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isHuawei", {
            get: function get() {
                return cc.sys.platform === cc.sys.HUAWEI_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "isAlipay", {
            get: function get() {
                return cc.sys.platform === cc.sys.ALIPAY_GAME;
            },
            enumerable: !1,
            configurable: !0
        }),
        e
    );
})();
o.default = n;
