var e = require;
var t = module;
var o = e("UtilLog"),
    n = {
        getSystemInfoSync: function getSystemInfoSync() {
            if (
                "object" != (typeof wx === "undefined" ? "undefined" : typeof wx) ||
                "function" != typeof wx.getSystemInfoSync
            )
                return o.logError("UtilWX - getSystemInfoSync - not find wx or wx.function"), {};
            wx.getSystemInfoSync();
        },
        setUserCloudStorage: function setUserCloudStorage(e) {
            "object" == (typeof wx === "undefined" ? "undefined" : typeof wx) &&
            "function" == typeof wx.setUserCloudStorage
                ? wx.setUserCloudStorage(e)
                : o.logError("UtilWX - setUserCloudStorage - not find wx or wx.function");
        },
        createUserInfoButton: function createUserInfoButton(e) {
            return "object" == (typeof wx === "undefined" ? "undefined" : typeof wx) &&
                "function" == typeof wx.createUserInfoButton
                ? wx.createUserInfoButton(e)
                : (o.logError("UtilWX - createUserInfoButton - not find wx or wx.function"), null);
        },
        shareAppMessage: function shareAppMessage(e) {
            "object" == (typeof wx === "undefined" ? "undefined" : typeof wx) && "function" == typeof wx.shareAppMessage
                ? wx.shareAppMessage(e)
                : o.logError("UtilWX - shareAppMessage - not find wx or wx.function");
        },
        getOpenDataContext: function getOpenDataContext() {
            return "object" == (typeof wx === "undefined" ? "undefined" : typeof wx) &&
                "function" == typeof wx.getOpenDataContext
                ? wx.getOpenDataContext()
                : (o.logError("UtilWX - getOpenDataContext - not find wx or wx.function"), null);
        },
        postMessage: function postMessage(e) {
            wx &&
            "object" == (typeof wx === "undefined" ? "undefined" : typeof wx) &&
            "function" == typeof wx.postMessage
                ? wx.postMessage(e)
                : o.logError("UtilWX - postMessage - not find wx or wx.function");
        }
    };
t.exports = n;
