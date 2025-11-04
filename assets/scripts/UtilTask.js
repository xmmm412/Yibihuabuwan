var e = require;
var t = module;
var o = e("UtilStorage"),
    n = e("UtilLog"),
    i = {
        _mIsInited: !1,
        _mIsNeedSave: !1,
        _mTaskMap: null,
        init: function init() {
            if (!this._mIsInited) {
                var e = o.getLocal("key_utilTaskMap");
                null == e || "" === e
                    ? ((this._mTaskMap = {}), (this._mIsNeedSave = !0))
                    : (this._mTaskMap = JSON.parse(e)),
                    this.save(),
                    (this._mIsInited = !0);
            }
        },
        save: function save() {
            if (this._mIsNeedSave) {
                var e = JSON.stringify(this._mTaskMap);
                o.setLocal("key_utilTaskMap", e), (this._mIsNeedSave = !1);
            } else n.logTrace("UtilTask - save - no need save");
        },
        getTaskData: function getTaskData(e) {
            return this._mTaskMap[e] || 0;
        },
        setTaskData: function setTaskData(e, t) {
            void 0 === t && (t = 0), (this._mTaskMap[e] = t), (this._mIsNeedSave = !0), this.save();
        },
        addTaskData: function addTaskData(e, t) {
            void 0 === t && (t = 0), (this._mTaskMap[e] += t), (this._mIsNeedSave = !0), this.save();
        }
    };
t.exports = i;
