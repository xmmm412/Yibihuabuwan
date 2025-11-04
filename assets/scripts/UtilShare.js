var e = require;
var t = module;
var o = e("UtilConfig"),
    n = e("UtilLog"),
    i = [];
(i[o.GAME_ID.MAZE] = !0),
    (i[o.GAME_ID.QUAN_DI] = !0),
    (i[o.GAME_ID.SIX_ELIMINATE] = !0),
    (i[o.GAME_ID.CHINESE_CHESS] = !0);
var r = [];
(r[o.GAME_ID.MAZE] = !0),
    (r[o.GAME_ID.QUAN_DI] = !0),
    (r[o.GAME_ID.SIX_ELIMINATE] = !0),
    (r[o.GAME_ID.CHINESE_CHESS] = !0);
var a = {
    _isEnabled: function _isEnabled(e) {
        return i[e] || !1;
    },
    _hasShareParam: function _hasShareParam(e) {
        return r[e] || !1;
    },
    _getShareParam: function _getShareParam() {
        return null;
    },
    isShareEnabled: function isShareEnabled(e) {
        return (
            !!(this._isEnabled(e) && this._hasShareParam(e) && ly && "function" == typeof ly.isShare) && ly.isShare()
        );
    },
    share: function share(e, t, o) {
        if ((void 0 === t && (t = function t() {}), void 0 === o && (o = new Map()), this._isEnabled(e))) {
            var i = this._getShareParam(e);
            n.logTrace("UtilShare - share - gameId:", e, " - shareParam:", i),
                ly && "function" == typeof ly.share && i && ly.share(i, t, o);
        }
    },
    shareGroupRank: function shareGroupRank(e, t, o) {
        if ((void 0 === t && (t = function t() {}), void 0 === o && (o = new Map()), this._isEnabled(e))) {
            var n = this._getShareParam(e);
            ly && "function" == typeof ly.shareGroupRank && n && ly.shareGroupRank(n, t, o);
        }
    },
    onRequestShareParam: function onRequestShareParam(e) {
        if (this._isEnabled(e)) {
            var t = this._getShareParam(e);
            ly &&
                "function" == typeof ly.onRequestShareParam &&
                t &&
                ly.onRequestShareParam(function () {
                    return t;
                });
        }
    }
};
t.exports = a;
