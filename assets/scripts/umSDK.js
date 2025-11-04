var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.init = function () {
            wx.uma &&
                (console.log("【UmengSDK init wx】"),
                wx.uma.init({appKey: e.appKey, useOpenid: !0, autoGetOpenid: !0, debug: !1}),
                (this._isInitOk = !0));
        }),
        (e.trackEvent = function (e, t) {
            wx.uma && wx.uma.trackEvent(e, t);
        }),
        (e.getSDKState = function () {
            return this._isInitOk;
        }),
        (e.appKey = "6180a598e0f9bb492b485174"),
        (e._isInitOk = !1),
        e
    );
})();
o.default = n;
