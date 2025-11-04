var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.UserMsgManager = o.LOGIN_TYPE_ENUM = void 0);
var n = e("LoadBundleConfigs"),
    i = e("GameConstant"),
    r = e("LyUtils"),
    a = e("Core");
(function (e) {
    (e[(e.INIT = 0)] = "INIT"), (e[(e.SUCCESS = 1)] = "SUCCESS"), (e[(e.FAIL = 2)] = "FAIL");
})(o.LOGIN_TYPE_ENUM || (o.LOGIN_TYPE_ENUM = {}));
var s = (function () {
    function e() {}
    return (
        (e.init = function (e, t, o) {
            var n = this,
                i = r.LyCommonUtils.GetLocalStorage(this.USER_LOCAL_STR),
                a = null;
            if (i && i.length > 0) (a = JSON.parse(i)), this.login(e, t, a.user_name, a.user_image, o);
            else {
                var s = t || this.getSourceId(),
                    c = this.getRandomName(),
                    l = this.getRandomAvatar();
                Promise.all([c, l]).then(function (i) {
                    var r = i[0],
                        c = i[1];
                    (a = {user_id: s, user_name: r, user_sex: 0, user_image: c}),
                        n.saveUserLocalInfo(a),
                        n.login(e, t, r, c, o);
                });
            }
            var u = null,
                f = r.LyCommonUtils.GetLocalStorage(this.USER_RANK_LOCAL_STR);
            if (f && f.length > 0) {
                var d = (u = JSON.parse(f)).day_max_score_time;
                new Date().getDate() != d &&
                    ((u.day_max_score = 0), (u.day_max_score_time = 0), this.saveUserRankLocalInfo(u));
            } else
                (u = {
                    user_level: 0,
                    user_upgrade_exp: 0,
                    user_now_exp: 0,
                    user_gold: 0,
                    user_diamonds: 0,
                    user_gate_all: 0,
                    max_score: 0,
                    week_max_score: 0,
                    day_max_score: 0,
                    day_max_score_time: 0
                }),
                    this.saveUserRankLocalInfo(u);
        }),
        (e.login = function (e, t, o, n, r) {
            var s = this.reqUrl + "mini/register",
                c = {source: e, source_id: t, game: i.GameConstant.GAME_NAME, nick_name: o, user_image: n},
                l = this.getUserLocalInfo();
            a.Core.UtilNet.createHttp.post(s, JSON.stringify(c), function (e) {
                0 == e.code && Object.assign(l, e.data), r();
            });
        }),
        (e.updateUserInfo = function (e) {
            var t = this.reqUrl + "mini/improve_user_base_info";
            a.Core.UtilNet.createHttp.post(t, JSON.stringify(e), function (e) {
                0 == e.code && console.log("用户数据保存成功");
            });
        }),
        (e.getSourceId = function () {
            var e = "",
                t = r.LyCommonUtils.GetLocalStorage(i.GameConstant.GAME_NAME + "_sid");
            if (t && t.length > 0) e = t;
            else {
                for (
                    var o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),
                        n = new Date().getTime() + "_",
                        a = 0;
                    a < 32;
                    a++
                ) {
                    n += o[Math.round(Math.random() * o.length)];
                }
                (e = i.GameConstant.GAME_NAME + n),
                    r.LyCommonUtils.SaveLocalStorage(i.GameConstant.GAME_NAME + "_sid", e);
            }
            return e;
        }),
        (e.getRandomName = function () {
            var e = this;
            return new Promise(function (t) {
                var o = "";
                e.useRandomMsg
                    ? ((o = "游客_" + Math.floor(89999 * Math.random() + 1e4)), t(o))
                    : a.Core.ResLoader.load(
                          n.BUNDLE_NAMES.COMMON,
                          "txt/names",
                          function (e) {
                              var n = e.text.split("\n");
                              (o = n[Math.floor(Math.random() * n.length)]), t(o);
                          },
                          cc.TextAsset
                      );
            });
        }),
        (e.getRandomAvatar = function () {
            var e = this;
            return new Promise(function (t) {
                var o = "http://";
                e.useRandomMsg
                    ? t(o)
                    : a.Core.ResLoader.load(
                          n.BUNDLE_NAMES.COMMON,
                          "txt/icons",
                          function (e) {
                              var n = e.text.split("\n");
                              (o = n[Math.floor(Math.random() * n.length)]), t(o);
                          },
                          cc.TextAsset
                      );
            });
        }),
        (e.getUserLocalInfo = function () {
            var e = r.LyCommonUtils.GetLocalStorage(this.USER_LOCAL_STR),
                t = null;
            return e && e.length > 0 && (t = JSON.parse(e)), t;
        }),
        (e.saveUserLocalInfo = function (e) {
            var t = JSON.stringify(e);
            r.LyCommonUtils.SaveLocalStorage(this.USER_LOCAL_STR, t);
        }),
        (e.updateUserName = function (e) {
            if (e && !(e.length <= 0)) {
                var t = this.getUserLocalInfo();
                (t.user_name = e), this.saveUserLocalInfo(t), this.updateUserInfo(t);
            }
        }),
        (e.updateUserAvatar = function (e) {
            if (e && !(e.length <= 0)) {
                var t = this.getUserLocalInfo();
                (t.user_image = e), this.saveUserLocalInfo(t), this.updateUserInfo(t);
            }
        }),
        (e.getRank = function (e, t, o) {
            var n = this.reqUrl + this.RANK_PATH,
                r = this.getUserLocalInfo(),
                s = JSON.stringify({
                    user_id: r.user_id,
                    game: i.GameConstant.GAME_NAME,
                    rank_type: e,
                    sub_game: o,
                    start_num: 0,
                    end_num: 99,
                    login_old: 1
                });
            a.Core.UtilNet.createHttp.post(n, s, function (e) {
                0 == e.code ? t && t(e.data) : t && t(null);
            });
        }),
        (e.getUserRank = function (e, t, o) {
            var n = this.reqUrl + this.RANK_PATH,
                r = this.getUserLocalInfo(),
                s = JSON.stringify({
                    user_id: r.user_id,
                    game: i.GameConstant.GAME_NAME,
                    rank_type: e,
                    sub_game: o,
                    start_num: 0,
                    end_num: 99,
                    login_old: 1
                });
            a.Core.UtilNet.createHttp.post(n, s, function (e) {
                0 == e.code ? t && t(e.data.my_rank.rank) : t && t(100);
            });
        }),
        (e.submitChallengeDuration = function (e, t) {
            var o = this,
                n = this.getUserRankLocalInfo(),
                r = n.day_max_score;
            if (0 != r && r <= e) t && t(1);
            else {
                var s = this.reqUrl + this.RANK_UPLOAD_PATH,
                    c = {
                        user_id: this.getUserLocalInfo().user_id,
                        game: i.GameConstant.GAME_NAME,
                        day_max_score: e,
                        login_old: 1
                    };
                a.Core.UtilNet.createHttp.post(s, JSON.stringify(c), function (e) {
                    if (0 == e.code) {
                        Object.assign(n, e.data);
                        var i = new Date().getDate();
                        (n.day_max_score_time = i), o.saveUserRankLocalInfo(n), t && t(0);
                    } else t && t(-1);
                });
            }
        }),
        (e.submitStage = function (e, t) {
            var o = this,
                n = this.getUserRankLocalInfo();
            if (e <= n.user_gate_all) t && t(1);
            else {
                var r = this.reqUrl + this.RANK_UPLOAD_PATH,
                    s = {
                        user_id: this.getUserLocalInfo().user_id,
                        game: i.GameConstant.GAME_NAME,
                        user_gate_count: e,
                        login_old: 1
                    };
                a.Core.UtilNet.createHttp.post(r, JSON.stringify(s), function (e) {
                    0 == e.code ? (Object.assign(n, e.data), o.saveUserRankLocalInfo(n), t && t(0)) : t && t(-1);
                });
            }
        }),
        (e.submitGold = function (e, t) {
            var o = this,
                n = this.getUserRankLocalInfo();
            if (e <= n.user_gold) t && t(1);
            else {
                var r = this.reqUrl + this.RANK_UPLOAD_PATH,
                    s = {
                        user_id: this.getUserLocalInfo().user_id,
                        game: i.GameConstant.GAME_NAME,
                        user_gold: e,
                        login_old: 1
                    };
                a.Core.UtilNet.createHttp.post(r, JSON.stringify(s), function (e) {
                    0 == e.code ? (Object.assign(n, e.data), o.saveUserRankLocalInfo(n), t && t(0)) : t && t(-1);
                });
            }
        }),
        (e.submitScore = function (e, t) {
            var o = this,
                n = this.getUserRankLocalInfo();
            if (e <= n.max_score) t && t(1);
            else {
                var r = this.reqUrl + this.RANK_UPLOAD_PATH,
                    s = {
                        user_id: this.getUserLocalInfo().user_id,
                        game: i.GameConstant.GAME_NAME,
                        sub_game: "classic",
                        max_score: e,
                        login_old: 1
                    };
                a.Core.UtilNet.createHttp.post(r, JSON.stringify(s), function (e) {
                    0 == e.code ? (Object.assign(n, e.data), o.saveUserRankLocalInfo(n), t && t(0)) : t && t(-1);
                });
            }
        }),
        (e.saveUserRankLocalInfo = function (e) {
            var t = JSON.stringify(e);
            r.LyCommonUtils.SaveLocalStorage(this.USER_RANK_LOCAL_STR, t);
        }),
        (e.getUserRankLocalInfo = function () {
            var e = r.LyCommonUtils.GetLocalStorage(this.USER_RANK_LOCAL_STR),
                t = null;
            return e && e.length > 0 && (t = JSON.parse(e)), t;
        }),
        (e.reqUrl = "https://gway.leyungame.com/"),
        (e.USER_LOCAL_STR = i.GameConstant.GAME_NAME + "_uIFo"),
        (e.USER_RANK_LOCAL_STR = i.GameConstant.GAME_NAME + "_uRIFO"),
        (e.useRandomMsg = !0),
        (e.RANK_PATH = "mini/rank/get_rank"),
        (e.RANK_UPLOAD_PATH = "mini/rank/upload_game_data"),
        e
    );
})();
o.UserMsgManager = s;
