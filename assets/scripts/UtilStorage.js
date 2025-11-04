var e = require;
var t = module;
var o = e("UtilLog"),
    n = e("UtilString"),
    i = e("UtilPlatform"),
    r = e("UtilNetwork"),
    a = {
        garbageCollect: function garbageCollect() {
            cc.sys.garbageCollect();
        },
        clearLocal: function clearLocal() {
            cc.sys.localStorage.clear();
        },
        setLocal: function setLocal(e, t, i) {
            void 0 === i && (i = !1);
            try {
                if (!e) throw new Error("key is empty.");
                "string" != typeof t && (t = t.toString()), i && (t = n.encrypt(t)), cc.sys.localStorage.setItem(e, t);
            } catch (r) {
                o.logError("UtilStorage - setLocal - err:" + r.message);
            }
        },
        getLocal: function getLocal(e, t) {
            void 0 === t && (t = !1);
            try {
                if (!e) throw new Error("key is empty.");
                var i = cc.sys.localStorage.getItem(e);
                return t && (i = n.decrypt(i)), i;
            } catch (r) {
                o.logError("UtilStorage - getLocal - err:" + r.message);
            }
        },
        removeLocal: function removeLocal(e) {
            try {
                if (!e) throw new Error("key is empty.");
                cc.sys.localStorage.removeItem(e);
            } catch (t) {
                o.logError("UtilStorage - getLocal - err:" + t.message);
            }
        },
        getRemote: function getRemote(e, t, o, a) {
            if ((void 0 === a && (a = !1), i.getPlatformId() == i.PLATFORM_ID.WEB)) {
                console.log("UtilStorage - getRemote - web - filePath:", e, " - fileExtension:", t, " - isDecrypt:", a);
                var s = {url: e, type: t};
                cc.loader.load(s, function (e, t) {
                    e ? console.log("UtilStorage - getRemote - web - load - err:", e) : (a && (t = n.decrypt(t)), o(t));
                });
            } else {
                console.log(
                    "UtilStorage - getRemote - other - filePath:",
                    e,
                    " - fileExtension:",
                    t,
                    " - isDecrypt:",
                    a
                );
                var c = this;
                r.createHttpReq(e, function (s) {
                    s && s.code == r.STATUS.TIME_OUT
                        ? (i.showToast("网络连接超时，请检查网络重试"),
                          setTimeout(function () {
                              c.getRemote(e, t, o, a);
                          }, 5e3))
                        : s && s.code == r.STATUS.NET_ERROR
                        ? (i.showToast("网络连接错误，请检查网络重试"),
                          setTimeout(function () {
                              c.getRemote(e, t, o, a);
                          }, 5e3))
                        : s && s.length > 0
                        ? (a && (s = n.decrypt(s)), o(s))
                        : console.log("UtilStorage - getRemote - other - other error.");
                });
            }
        },
        pushRemote: function pushRemote(e, t, o, n, i) {
            void 0 === n && (n = !1), void 0 === i && (i = function i() {});
        },
        pullRemote: function pullRemote(e, t, o, n) {
            void 0 === o && (o = !1), void 0 === n && (n = function n() {});
        }
    };
t.exports = a;
