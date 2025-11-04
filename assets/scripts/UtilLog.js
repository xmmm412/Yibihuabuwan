var e = require;
var t = module;
var o = {OFF: 0, FATAL: 1, ERROR: 2, WARN: 3, INFO: 4, DEBUG: 5, TRACE: 6, ALL: 7},
    n = {
        LOG_LEVEL: o,
        _mIsShowLogs: !0,
        _mLogsLevel: o.ALL,
        setShowLogs: function setShowLogs(e) {
            this._mIsShowLogs = e;
        },
        isShowLogs: function isShowLogs() {
            return this._mIsShowLogs;
        },
        setLogsLevel: function setLogsLevel(e) {
            this._mLogsLevel = e;
        },
        getLogsLevel: function getLogsLevel() {
            return this._mLogsLevel;
        },
        logFatal: function logFatal() {
            if (n._mIsShowLogs && n._mLogsLevel >= o.FATAL) {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) {
                    t[i] = arguments[i];
                }
                console.log("UtilLog.logFatal>", t);
            }
        },
        logError: function logError() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.ERROR) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.log("UtilLog.logError>", t);
            }
        },
        logWarn: function logWarn() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.WARN) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.log("UtilLog.logWarn>", t);
            }
        },
        logInfo: function logInfo() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.INFO) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.log("UtilLog.logInfo>", t);
            }
        },
        logDebug: function logDebug() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.DEBUG) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.log("UtilLog.logDebug>", t);
            }
        },
        logTrace: function logTrace() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.TRACE) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.log("UtilLog.logTrace>", t);
            }
        },
        logAll: function logAll() {
            if (this._mIsShowLogs) {
                for (var e = arguments.length, t = new Array(e), o = 0; o < e; o++) {
                    t[o] = arguments[o];
                }
                console.log("UtilLog.logAll>", t);
            }
        },
        dumpFatal: function dumpFatal() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.FATAL) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.dump("UtilLog.dumpFatal>", t);
            }
        },
        dumpError: function dumpError() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.ERROR) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.dump("UtilLog.dumpError>", t);
            }
        },
        dumpWarn: function dumpWarn() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.WARN) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.dump("UtilLog.dumpWarn>", t);
            }
        },
        dumpInfo: function dumpInfo() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.INFO) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.dump("UtilLog.dumpInfo>", t);
            }
        },
        dumpDebug: function dumpDebug() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.DEBUG) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.dump("UtilLog.dumpDebug>", t);
            }
        },
        dumpTrace: function dumpTrace() {
            if (this._mIsShowLogs && this._mLogsLevel >= o.TRACE) {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
                    t[n] = arguments[n];
                }
                console.dump("UtilLog.dumpTrace>", t);
            }
        },
        dumpAll: function dumpAll() {
            if (this._mIsShowLogs) {
                for (var e = arguments.length, t = new Array(e), o = 0; o < e; o++) {
                    t[o] = arguments[o];
                }
                console.dump("UtilLog.dumpAll>", t);
            }
        }
    };
t.exports = n;
