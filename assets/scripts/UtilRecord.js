var e = require;
var t = module;
var o = e("UtilLog"),
    n = e("UtilConfig"),
    i = e("UtilTime"),
    r = e("UtilStorage"),
    a = {
        _mIsInited: !1,
        _mLastSubmitScoreTime: 0,
        _mIsNeedSave: [],
        _mRecordMapKey: [],
        _mRecordMapValue: [],
        init: function init() {
            if (!this._mIsInited) {
                this._mLastSubmitScoreTime = r.getLocal("key_lastSubmitWeekScoreTime") || 0;
                for (var e = n.GAME_ID.MIN + 1; e < n.GAME_ID.MAX; e++) {
                    this._mRecordMapKey[e] = "key_utilRecordMap_" + e;
                    var t = r.getLocal(this._mRecordMapKey[e]);
                    null == t || "" === t
                        ? ((this._mRecordMapValue[e] = {
                              integral: 0,
                              weekHighestScore: 0,
                              historyHighestScore: 0,
                              totalScore: 0,
                              currentStage: 0,
                              currentMapId: 0,
                              currentDifficultLevel: 0,
                              currentSkinId: 0,
                              currentStatus: ""
                          }),
                          (this._mIsNeedSave[e] = !0))
                        : ((this._mRecordMapValue[e] = JSON.parse(t)), (this._mIsNeedSave[e] = !1));
                }
                this.save(), (this._mIsInited = !0);
            }
        },
        save: function save() {
            for (var e = n.GAME_ID.MIN + 1; e < n.GAME_ID.MAX; e++) {
                if (this._mIsNeedSave[e]) {
                    var t = JSON.stringify(this._mRecordMapValue[e]);
                    r.setLocal(this._mRecordMapKey[e], t), (this._mIsNeedSave[e] = !1);
                } else o.logTrace("UtilRecord - save - <" + e + "> - no need save");
            }
        },
        updateScore: function updateScore(e, t, o) {
            void 0 === o && (o = function o() {});
            var n = i.getTimestamp();
            i.isSameWeek(n, this._mLastSubmitScoreTime)
                ? t > (this._mRecordMapValue[e].weekHighestScore || 0) &&
                  (this._mRecordMapValue[e].weekHighestScore = t)
                : (this._mRecordMapValue[e].weekHighestScore = t),
                t > (this._mRecordMapValue[e].historyHighestScore || 0) &&
                    (this._mRecordMapValue[e].historyHighestScore = t);
            var a = this._mRecordMapValue[e].totalScore || 0;
            (this._mRecordMapValue[e].totalScore = a + t),
                (this._mIsNeedSave[e] = !0),
                this.save(),
                r.setLocal("key_lastSubmitWeekScoreTime", this._mLastSubmitScoreTime),
                "function" == typeof o && o();
        },
        getIntegral: function getIntegral(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].integral || (this._mRecordMapValue[e].integral = t),
                this._mRecordMapValue[e].integral
            );
        },
        addIntegral: function addIntegral(e, t) {
            void 0 === t && (t = 0), (this._mRecordMapValue[e].integral += t), (this._mIsNeedSave[e] = !0), this.save();
        },
        getWeekHighestScore: function getWeekHighestScore(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].weekHighestScore || (this._mRecordMapValue[e].weekHighestScore = t),
                this._mRecordMapValue[e].weekHighestScore
            );
        },
        setWeekHighestScore: function setWeekHighestScore(e, t) {
            void 0 === t && (t = 0),
                (this._mRecordMapValue[e].weekHighestScore = t),
                (this._mIsNeedSave[e] = !0),
                this.save();
        },
        getHistoryHighestScore: function getHistoryHighestScore(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].historyHighestScore || (this._mRecordMapValue[e].historyHighestScore = t),
                this._mRecordMapValue[e].historyHighestScore
            );
        },
        setHistoryHighestScore: function setHistoryHighestScore(e, t) {
            void 0 === t && (t = 0),
                (this._mRecordMapValue[e].hitoryHighestScores = t),
                (this._mIsNeedSave[e] = !0),
                this.save();
        },
        getTotalScore: function getTotalScore(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].totalScore || (this._mRecordMapValue[e].totalScore = t),
                this._mRecordMapValue[e].totalScore
            );
        },
        getCurrentStage: function getCurrentStage(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].currentStage || (this._mRecordMapValue[e].currentStage = t),
                this._mRecordMapValue[e].currentStage
            );
        },
        setCurrentStage: function setCurrentStage(e, t) {
            (this._mRecordMapValue[e].currentStage = t), (this._mIsNeedSave[e] = !0), this.save();
        },
        getCurrentSkinId: function getCurrentSkinId(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].currentSkinId || (this._mRecordMapValue[e].currentSkinId = t),
                this._mRecordMapValue[e].currentSkinId
            );
        },
        setCurrentSkinId: function setCurrentSkinId(e, t) {
            (this._mRecordMapValue[e].currentSkinId = t), (this._mIsNeedSave[e] = !0), this.save();
        },
        getCurrentMapId: function getCurrentMapId(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].currentMapId || (this._mRecordMapValue[e].currentMapId = t),
                this._mRecordMapValue[e].currentMapId
            );
        },
        setCurrentMapId: function setCurrentMapId(e, t) {
            (this._mRecordMapValue[e].currentMapId = t), (this._mIsNeedSave[e] = !0), this.save();
        },
        getCurrentDiffcultLevel: function getCurrentDiffcultLevel(e, t) {
            return (
                void 0 === t && (t = 0),
                this._mRecordMapValue[e].currentDifficultLevel || (this._mRecordMapValue[e].currentDifficultLevel = t),
                this._mRecordMapValue[e].currentDifficultLevel
            );
        },
        setCurrentDifficultLevel: function setCurrentDifficultLevel(e, t) {
            (this._mRecordMapValue[e].currentDifficultLevel = t), (this._mIsNeedSave[e] = !0), this.save();
        },
        getCurrentStatus: function getCurrentStatus(e, t) {
            return (
                void 0 === t && (t = ""),
                this._mRecordMapValue[e].currentStatus || (this._mRecordMapValue[e].currentStatus = t),
                this._mRecordMapValue[e].currentStatus
            );
        },
        setCurrentStatus: function setCurrentStatus(e, t) {
            (this._mRecordMapValue[e].currentStatus = t), (this._mIsNeedSave[e] = !0), this.save();
        }
    };
t.exports = a;
