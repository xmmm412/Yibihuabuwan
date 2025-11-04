var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.wxReYunControl = void 0);
var n = e("GameConstant"),
    i = e("Core"),
    r = e("LyUtils"),
    a = (function () {
        function e() {}
        return (
            (e.initReYun = function () {
                var t = this;
                if (window.sdk) {
                    this.getIpu_ecpmData(), window.sdk.init(e.APP_KEY, {name: n.GameConstant.GAME_NAME});
                    var o = this.getUserID();
                    setTimeout(function () {
                        o && t.register();
                    }, 250),
                        setTimeout(function () {
                            t.loggedin();
                        }, 500);
                }
            }),
            (e.register = function () {
                console.log("wx 统计用户注册数据 ", e.ACCOUNT_ID), window.sdk.register(e.ACCOUNT_ID);
            }),
            (e.loggedin = function () {
                console.log("wx 统计用户登录数据 ", e.ACCOUNT_ID), window.sdk.loggedin(e.ACCOUNT_ID);
            }),
            (e.ordinaryEvent = function (e) {
                window.sdk && (console.log("send Event ordinaryEventName...........", e), window.sdk.event(e));
            }),
            (e.getUserID = function () {
                var t = this.getUserLocalMsg(),
                    o = !1;
                if (t) (e.ACCOUNT_ID = t), (o = !1);
                else {
                    var n = new Date().getTime() + "" + Math.floor(9999 * Math.random() + 1);
                    (e.ACCOUNT_ID = n), this.setUserLocalMsg(n), (o = !0);
                }
                return o;
            }),
            (e.getUserLocalMsg = function () {
                var e = r.LyCommonUtils.GetLocalStorage("GAME_USERINFO_STR_" + n.GameConstant.GAME_NAME),
                    t = null;
                return e && e.length > 0 && (t = e), t;
            }),
            (e.setUserLocalMsg = function (e) {
                r.LyCommonUtils.SaveLocalStorage("GAME_USERINFO_STR_" + n.GameConstant.GAME_NAME, e);
            }),
            (e.getReq = function (e, t, o) {
                i.Core.UtilNet.createHttp.get(e, function (n) {
                    console.log("http responseData---: ", n),
                        200 == n.http_status
                            ? n.data
                                ? t(n.data)
                                : t(n)
                            : o && console.log(e, "回包是空", JSON.stringify(n || {}));
                });
            }),
            (e.getIpu_ecpmData = function () {
                var t = this,
                    o = "https://gway.leyungame.com/game/app_project/ipu_ecpm/" + e.ID;
                this.getReq(
                    o,
                    function (o) {
                        if ((console.log("回包:", o), o && o.projectId)) {
                            (e.ipuNum = o.ipuNum),
                                (e.chaIpuNum = o.chaIpuNum),
                                (e.returnTime = o.returnTime),
                                console.log("wxReYunControl.returnTime = ", e.returnTime);
                            var n = t.getFirstEnterConfig(),
                                i = new Date().getTime() - n.time,
                                r = 36e5 * e.returnTime;
                            e.needReportEvent19 = i <= r;
                        }
                    },
                    !1
                );
            }),
            (e.getFirstEnterConfig = function () {
                var e = r.LyCommonUtils.GetLocalStorage("userFirstEnterTime"),
                    t = {time: 0, isFirst: !1};
                if (e && e.length > 0) {
                    var o = parseInt(e);
                    (t.time = o), (t.isFirst = !1);
                } else
                    (t.time = new Date().getTime()),
                        (t.isFirst = !0),
                        r.LyCommonUtils.SaveLocalStorage("userFirstEnterTime", t.time + "");
                return t;
            }),
            (e.addBannerIpu = function () {
                e.ordinaryEvent("event_18");
            }),
            (e.addVideoIpu = function () {
                e.ordinaryEvent("event_16"),
                    e.needReportEvent19 &&
                        !this.getIsReportEvent19() &&
                        this.addVideoShowCount() >= e.ipuNum &&
                        (e.ordinaryEvent("event_19"), this.setIsReportEvent19());
            }),
            (e.addInterIpu = function () {
                e.ordinaryEvent("event_17"),
                    e.needReportEvent19 &&
                        !this.getIsReportEvent19() &&
                        this.addInterShowCount() >= e.chaIpuNum &&
                        (e.ordinaryEvent("event_19"), this.setIsReportEvent19());
            }),
            (e.getVideoShowCount = function () {
                var e = r.LyCommonUtils.GetLocalStorage("videoShowCount_lmfy"),
                    t = 0;
                return e && e.length > 0 && (t = parseInt(e)), t;
            }),
            (e.addVideoShowCount = function () {
                var e = this.getVideoShowCount();
                return (e += 1), r.LyCommonUtils.SaveLocalStorage("videoShowCount_lmfy", e + ""), e;
            }),
            (e.getInterShowCount = function () {
                var e = r.LyCommonUtils.GetLocalStorage("InterShowCount_lmfy"),
                    t = 0;
                return e && e.length > 0 && (t = parseInt(e)), t;
            }),
            (e.addInterShowCount = function () {
                var e = this.getInterShowCount();
                return (e += 1), r.LyCommonUtils.SaveLocalStorage("InterShowCount_lmfy", e + ""), e;
            }),
            (e.getIsReportEvent19 = function () {
                var e = r.LyCommonUtils.GetLocalStorage("IsReportEvent19_lmfy");
                return !!(e && e.length > 0);
            }),
            (e.setIsReportEvent19 = function () {
                r.LyCommonUtils.SaveLocalStorage("IsReportEvent19_lmfy", "true");
            }),
            (e.APP_KEY = "2d8787b56b5bcdab8e6358aab4f74eb1"),
            (e.ID = "116246"),
            (e.ACCOUNT_ID = ""),
            (e.ipuNum = 0),
            (e.chaIpuNum = 0),
            (e.returnTime = 6),
            (e.needReportEvent19 = !1),
            e
        );
    })();
o.wxReYunControl = a;
