var e = require;
var t = module;
var o = e("UtilNet"),
    n = e("UtilConfig"),
    i = e("UtilUserInfo"),
    r = {
        isQuerySuccess: [],
        canSignIn: [],
        continuesDays: [],
        lastSignTime: [],
        init: function init() {
            for (var e in n.GAME_APP_ID) {
                (r.isQuerySuccess[n.GAME_APP_ID[e]] = !1),
                    (r.canSignIn[n.GAME_APP_ID[e]] = !1),
                    (r.continuesDays[n.GAME_APP_ID[e]] = 0),
                    (r.lastSignTime[n.GAME_APP_ID[e]] = 0);
            }
        },
        querySignInfo: function querySignInfo(e) {
            if ((void 0 === e && (e = n.GAME_APP_ID.CHINESE_CHESS), !r.isQuerySuccess[e])) {
                var t = o.URL_DOMAIN + "mini/user_sign",
                    a = i.getUserId(),
                    s = {user_id: parseInt(a), game: e};
                o.createHttp.post({url: t, timeout: 5e3}, JSON.stringify(s), function (t) {
                    0 == t.code &&
                        ((r.isQuerySuccess[e] = !0),
                        (r.canSignIn[e] = t.data.can_sign_in || !1),
                        (r.continuesDays[e] = t.data.consecutive_num || 0),
                        (r.lastSignTime[e] = t.data.last_sign_in_time || 0));
                });
            }
        },
        getLastSignTime: function getLastSignTime(e) {
            return void 0 === e && (e = n.GAME_APP_ID.CHINESE_CHESS), r.isQuerySuccess[e] ? r.lastSignTime[e] : 0;
        },
        getContinueousSignDays: function getContinueousSignDays(e) {
            return void 0 === e && (e = n.GAME_APP_ID.CHINESE_CHESS), r.isQuerySuccess[e] ? r.continuesDays[e] : 0;
        },
        isNeedSign: function isNeedSign(e) {
            return void 0 === e && (e = n.GAME_APP_ID.CHINESE_CHESS), !r.isQuerySuccess[e] || r.canSignIn[e];
        },
        sign: function sign(e, t) {
            if (
                (void 0 === e && (e = n.GAME_APP_ID.CHINESE_CHESS),
                void 0 === t && (t = function t() {}),
                r.isQuerySuccess[e])
            ) {
                if (r.canSignIn[e]) {
                    var a = o.URL_DOMAIN + "mini/user_sign_in",
                        s = i.getUserId(),
                        c = {user_id: parseInt(s), game: e};
                    o.createHttp.post({url: a, timeout: 5e3}, JSON.stringify(c), function (o) {
                        var n, i;
                        0 == o.code
                            ? ((r.canSignIn[e] = !1), (r.continuesDays[e] += 1), (n = !0), (i = "签到成功!"))
                            : 1202 == o.code
                            ? ((n = !1), (i = "签到失败，今天已经签过到了!"))
                            : ((n = !1), (i = "签到失败，未知错误!")),
                            "function" == typeof t && t(n, i);
                    });
                } else "function" == typeof t && t(!1, "签到失败，今天已经签过到了!");
            } else "function" == typeof t && t(!1, "签到失败，请联网后重试!");
        }
    };
t.exports = r;
