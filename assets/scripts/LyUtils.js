var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.LyCommonUtils = o.LyUtils = void 0);
var n = e("LoadBundleConfigs"),
    i = e("GameConstant"),
    r = e("PlaformConfig"),
    a = e("Core"),
    s = e("PlatformCtrl"),
    c = (function () {
        function e() {}
        return (
            (e.getNativeAdMsg = function (e, t, o) {
                var n = cc.find("Canvas"),
                    i = n.width,
                    r = n.height,
                    a = t / e,
                    s = Math.floor((e / i) * 1e3);
                return {width: s, height: Math.floor(s * a), posY: Math.floor((1e3 * (r / 2 - o)) / r)};
            }),
            (e.transformNumToKiloRate = function (e, t) {
                var o = cc.winSize,
                    n = t ? o.width : o.height;
                return Math.floor((e / n) * 1e3);
            }),
            (e.getNodeMarginWorldTopDis = function (e) {
                var t = e.convertToWorldSpaceAR(cc.v2(0, 0)),
                    o = cc.winSize,
                    n = t.y + e.height / 2;
                return o.height - n;
            }),
            (e.showToast = function (e, t) {
                this.USE_LOCAL_TOAST
                    ? a.Core.ResLoader.load(n.BUNDLE_NAMES.COMMON, "GUI/toast/prefab/toastPrefab", function (o) {
                          var n = cc.instantiate(o);
                          t ? t.addChild(n) : cc.director.getScene().addChild(n),
                              (n.zIndex = 501),
                              n.getComponent("ToastScript").showToast(e);
                      })
                    : window.ly.showToast(e);
            }),
            (e.versionToNum = function (e) {
                for (
                    var t = (e = e.toString()).split("."), o = ["", "0", "00", "000", "0000"].reverse(), n = 0;
                    n < t.length;
                    n++
                ) {
                    var i = t[n].length;
                    t[n] = o[i] + t[n];
                }
                return t.join("");
            }),
            (e.cpr_version = function (e, t) {
                return this.versionToNum(e) == this.versionToNum(t);
            }),
            (e.getAdPosByNode = function (e) {
                var t = e.convertToWorldSpaceAR(cc.v2(0, 0)),
                    o = cc.v2(t.x - e.width / 2, t.y + e.height / 2),
                    n = cc.winSize,
                    i = o.x,
                    r = cc.winSize.height - o.y,
                    a = i / n.width,
                    s = r / n.height,
                    c = cc.view.getFrameSize();
                return {left: c.width * a, top: c.height * s};
            }),
            (e.showProtocalUI = function (e) {
                void 0 === e && (e = null),
                    a.Core.ResLoader.load(n.BUNDLE_NAMES.COMMON, "GUI/protocol/prefab/protocalHallLayer", function (t) {
                        var o = cc.instantiate(t);
                        cc.find("Canvas").parent.addChild(o),
                            o.getComponent("protocalHallLayer").setClickCallback(e),
                            (o.zIndex = 500);
                    });
            }),
            (e.showUserProLayer = function () {
                a.Core.ResLoader.load(n.BUNDLE_NAMES.COMMON, "GUI/protocol/prefab/userProShowLayer", function (e) {
                    var t = cc.instantiate(e);
                    cc.find("Canvas").parent.addChild(t), (t.zIndex = 502);
                });
            }),
            (e.showPrivateProLayer = function () {
                a.Core.ResLoader.load(n.BUNDLE_NAMES.COMMON, "GUI/protocol/prefab/privateShowLayer", function (e) {
                    var t = cc.instantiate(e);
                    cc.find("Canvas").parent.addChild(t), (t.zIndex = 501);
                });
            }),
            (e.showProtocal = function (e) {
                void 0 === e && (e = null),
                    !this.getLocalNeedShowProtocal() ||
                    (s.PlatformCtrl.getPlatformType() != r.PLATFORM.MiQuickGame &&
                        s.PlatformCtrl.getPlatformType() != r.PLATFORM.OppoQuickGame)
                        ? "function" == typeof e && e()
                        : this.showProtocalUI(e);
            }),
            (e.getLocalNeedShowProtocal = function () {
                var e = i.GameConstant.GAME_NAME + "_showProtocal",
                    t = cc.sys.localStorage.getItem(e),
                    o = !0;
                return t && t.length > 0 && (o = !1), o;
            }),
            (e.setIsShowProtocal = function () {
                var e = i.GameConstant.GAME_NAME + "_showProtocal";
                cc.sys.localStorage.setItem(e, "true");
            }),
            (e.loadPic = function (e, t) {
                cc.assetManager.loadRemote(e, {ext: ".png"}, function (o, n) {
                    o
                        ? (console.error("load _url:", e, " error:", o), "function" == typeof t && t(!1))
                        : "function" == typeof t && t(new cc.SpriteFrame(n));
                });
            }),
            (e.loadPngPic = function (e, t) {
                cc.assetManager.loadRemote(e, {ext: ".png"}, function (o, n) {
                    o
                        ? console.error("load _url:", e, " error:", o)
                        : "function" == typeof t && t(new cc.SpriteFrame(n));
                });
            }),
            (e.USE_LOCAL_TOAST = !0),
            e
        );
    })();
o.LyUtils = c;
var l = (function () {
    function e() {}
    return (
        (e.log = function () {}),
        (e.setGameName = function (e) {
            i.GameConstant.GAME_NAME += e + "_";
        }),
        (e.deepCopy = function (e) {
            var t;
            if ("object" == (typeof e === "undefined" ? "undefined" : typeof e)) {
                if (Array.isArray(e))
                    for (var o in ((t = []), e)) {
                        t.push(this.deepCopy(e[o]));
                    }
                else if (null === e) t = null;
                else if (e.constructor === RegExp) t = e;
                else
                    for (var o in ((t = {}), e)) {
                        t[o] = this.deepCopy(e[o]);
                    }
            } else t = e;
            return t;
        }),
        (e._compileStr = function (e) {
            for (var t = String.fromCharCode(e.charCodeAt(0) + e.length), o = 1; o < e.length; o++) {
                t += String.fromCharCode(e.charCodeAt(o) + e.charCodeAt(o - 1));
            }
            return escape(t);
        }),
        (e._uncompileStr = function (e) {
            e = unescape(e);
            for (var t = String.fromCharCode(e.charCodeAt(0) - e.length), o = 1; o < e.length; o++) {
                t += String.fromCharCode(e.charCodeAt(o) - t.charCodeAt(o - 1));
            }
            return t;
        }),
        (e.SaveLocalStorage = function (e, t) {
            var o = e + "",
                n = t + "";
            (o = this._compileStr(o)), (n = this._compileStr(n)), cc.sys.localStorage.setItem(o, n);
        }),
        (e.GetLocalStorage = function (e, t) {
            var o = e + "";
            o = this._compileStr(o);
            var n = cc.sys.localStorage.getItem(o);
            return n && n.length > 0 ? this._uncompileStr(n) : t;
        }),
        (e.dealwithSpecialString = function (e) {
            var t;
            return (
                console.log("dealwithSpecialString str:", e),
                (t = unescape(escape(e).replace(/\%uD.{3}/g, "□")).replace(/&/g, "□")),
                console.log("result:", t, " totalLen:0"),
                t
            );
        }),
        (e.dealwithNumber = function (e, t) {
            e = parseInt(e);
            for (
                var o = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
                    n = ["K", "M", "G", "T", "W", "B", "L", "wbl", "a", "aa"],
                    i = o.length,
                    r = -1,
                    a = 0;
                a < i - 1;
                a++
            ) {
                if (e < (s = Math.pow(10, o[a]))) return e;
                if (e > s && e <= 1e3 * s) {
                    r = a;
                    break;
                }
            }
            if (r >= 0) {
                var s = Math.pow(10, o[r]);
                return t ? Math.ceil((e / s) * 100) / 100 + n[r] : Math.floor((e / s) * 100) / 100 + n[r];
            }
            return e;
        }),
        (e.loadResMsgByBundle = function (e, t, o) {
            var n = e.split("/");
            if ("common" != n[0]) {
                var i = n[0] + "Res",
                    r = "";
                "gameLobby" == n[0] ? ((i = "lobby"), (r = e)) : (r = e.replace(n[0] + "/", ""));
                var a = cc.assetManager.getBundle(i);
                a
                    ? a.load(r, t, function (e, t) {
                          e ? o && o("load res fail") : o && o(null, t);
                      })
                    : o && o(null, null);
            } else
                cc.assetManager.resources.load(e, t, function (e, t) {
                    e ? o && o("load res fail") : o && o(null, t);
                });
        }),
        e
    );
})();
o.LyCommonUtils = l;
