var e = require;
var t = module;
var o = e("UtilStorage"),
    n = e("UtilLog"),
    i = {
        _mIsInited: !1,
        _mIsNeedSave: !1,
        _mActMap: null,
        init: function init() {
            if (!this._mIsInited) {
                var e = o.getLocal("key_utilActMap");
                null == e || "" === e
                    ? ((this._mActMap = {}), (this._mIsNeedSave = !0))
                    : (this._mActMap = JSON.parse(e)),
                    this.save(),
                    (this._mIsInited = !0);
            }
        },
        save: function save() {
            if (this._mIsNeedSave) {
                var e = JSON.stringify(this._mActMap);
                o.setLocal("key_utilActMap", e), (this._mIsNeedSave = !1);
            } else n.logTrace("UtilAct - save - no need save");
        },
        getActivityData: function getActivityData(e) {
            return this._mActMap[e] || {};
        },
        setActivityData: function setActivityData(e, t) {
            void 0 === t && (t = {}), (this._mActMap[e] = t), (this._mIsNeedSave = !0), this.save();
        }
    };
t.exports = i;
