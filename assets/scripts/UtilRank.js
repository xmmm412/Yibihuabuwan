var e = require;
var t = module;
var o = e("UtilConfig"),
    n = {WEEK: 0, ALL: 1, FRIEND_WEEK: 2, FRIEND_ALL: 3, GROUP_WEEK: 4, GROUP_ALL: 5},
    i = [];
i[o.GAME_ID.CHINESE_CHESS] = !0;
var r = {
    RANK_MODE: n,
    _getRankModeName: function _getRankModeName(e) {
        return e == n.WEEK
            ? "week"
            : e == n.ALL
            ? "all"
            : e == n.FRIEND_WEEK
            ? "friendWeek"
            : e == n.FRIEND_ALL
            ? "friendAll"
            : e == n.GROUP_WEEK
            ? "groupWeek"
            : e == n.GROUP_ALL
            ? "groupAll"
            : "week";
    },
    isRankEnabled: function isRankEnabled(e) {
        return i[e] || !1;
    }
};
t.exports = r;
