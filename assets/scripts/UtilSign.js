var e = require;
var t = module;
var o = e("UtilLog"),
    n = e("UtilStorage"),
    i = e("UtilConfig"),
    r = e("UtilTime"),
    a = {
        _mIsInited: !1,
        _mCurDayTimestamp: -1,
        _mIsNeedSave: [],
        _mSignMapKey: [],
        _mSignMapValue: [],
        init: function init() {
            if (!this._mIsInited) {
                this._mCurDayTimestamp = r.getEarlyMorningTimpstamp(r.getTimestamp());
                for (var e = i.GAME_ID.MIN + 1; e < i.GAME_ID.MAX; e++) {
                    this._mSignMapKey[e] = "key_utilSignMap_" + e;
                    var t = n.getLocal(this._mSignMapKey[e]);
                    null == t || "" === t
                        ? ((this._mSignMapValue[e] = {lastSignTimestamp: 0, continueousSignDays: 0}),
                          (this._mIsNeedSave[e] = !0))
                        : ((this._mSignMapValue[e] = JSON.parse(t)), (this._mIsNeedSave[e] = !1));
                }
                this.save(), (this._mIsInited = !0);
            }
        },
        save: function save() {
            for (var e = i.GAME_ID.MIN + 1; e < i.GAME_ID.MAX; e++) {
                if (this._mIsNeedSave[e]) {
                    var t = JSON.stringify(this._mSignMapValue[e]);
                    n.setLocal(this._mSignMapKey[e], t), (this._mIsNeedSave[e] = !1);
                } else o.logTrace("UtilSign - save - no need save");
            }
        },
        getSignReward: function getSignReward() {
            return {};
        },
        getCurrDayTimestamp: function getCurrDayTimestamp() {
            return this._mCurDayTimestamp;
        },
        getLastSignTimestamp: function getLastSignTimestamp(e) {
            return this._mSignMapValue[e].lastSignTimestamp || 0;
        },
        getContinueousSignDays: function getContinueousSignDays(e) {
            return this._mSignMapValue[e].continueousSignDays || 0;
        },
        resetContinueousSignDays: function resetContinueousSignDays(e) {
            (this._mSignMapValue[e].continueousSignDays = 0), (this._mIsNeedSave[e] = !0), this.save();
        },
        isNeedSign: function isNeedSign(e) {
            var t = this._mSignMapValue[e].lastSignTimestamp || 0;
            return this._mCurDayTimestamp >= 0 && t >= 0 && this._mCurDayTimestamp > t;
        },
        sign: function sign(e, t) {
            this.isNeedSign(e)
                ? ((this._mSignMapValue[e].lastSignTimestamp = this._mCurDayTimestamp),
                  (this._mSignMapValue[e].continueousSignDays += 1),
                  (this._mIsNeedSave[e] = !0),
                  this.save(),
                  "function" == typeof t && t(!0))
                : "function" == typeof t && t(!1);
        },
        getSignIntervalDays: function getSignIntervalDays(e) {
            if (this._mCurDayTimestamp <= 0) return 0;
            var t = this._mSignMapValue[e].lastSignTimestamp;
            return r.getIntervalDay(this._mCurDayTimestamp, t);
        }
    };
t.exports = a;
