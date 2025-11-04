var e = require;
var t = module;
var o = e("UtilStorage"),
    n = e("UtilLog"),
    i = {
        CONSTS_VALUE: {SIX_ELIMINATE_VIDEO_DAY_MAX_NUM: 10, SIX_ELIMINATE_SHARE_DAY_MAX_NUM: 1e6},
        _mIsInited: !1,
        _mIsNeedSave: !1,
        _mStatisticsMap: null,
        init: function init() {
            if (!this._mIsInited) {
                var e = o.getLocal("key_utilStatisticskMap");
                null == e || "" === e
                    ? ((this._mStatisticsMap = {}), (this._mIsNeedSave = !0))
                    : (this._mStatisticsMap = JSON.parse(e)),
                    this.save(),
                    (this._mIsInited = !0);
            }
        },
        save: function save() {
            if (this._mIsNeedSave) {
                var e = JSON.stringify(this._mStatisticsMap);
                o.setLocal("key_utilStatisticskMap", e), (this._mIsNeedSave = !1);
            } else n.logTrace("UtilStatistics - save - no need save");
        },
        getSatisticsData: function getSatisticsData(e) {
            return this._mStatisticsMap[e] || 0;
        },
        setSatisticsData: function setSatisticsData(e, t) {
            void 0 === t && (t = 0), (this._mStatisticsMap[e] = t), (this._mIsNeedSave = !0), this.save();
        },
        addSatisticsData: function addSatisticsData(e, t) {
            void 0 === t && (t = 0), (this._mStatisticsMap[e] += t), (this._mIsNeedSave = !0), this.save();
        }
    };
t.exports = i;
