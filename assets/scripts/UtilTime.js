var e = require;
var t = module;
var o = e("UtilLog"),
    n = {
        getDate: function getDate() {
            return new Date();
        },
        getYYMMDD: function getYYMMDD() {
            var e = this.getTimestamp();
            return this.convertTimestamp_2_YYMMDD(e);
        },
        getTimestamp: function getTimestamp() {
            return this.getDate().getTime();
        },
        getServerDate: function getServerDate() {
            var e = null;
            try {
                var t = this.getServerYYMMDD();
                e = this.convertYYMMDD_2_timestamp(t);
            } catch (n) {
                o.logError("UtilTime - getServerDate - try catch error"), (e = this.getDate());
            }
            return e;
        },
        getServerYYMMDD: function getServerYYMMDD() {
            if (ly && ly.TimeUtil && ly.TimeUtil.getDate) {
                var e = ly.TimeUtil.getDate();
                return "number" != typeof e && (e = parseInt(e)), e;
            }
            return -1;
        },
        getServerTimestamp: function getServerTimestamp() {
            if (ly && ly.TimeUtil && ly.TimeUtil.getDate) {
                var e = ly.TimeUtil.getDate();
                return "number" != typeof e && (e = parseInt(e)), this.convertYYMMDD_2_timestamp(e);
            }
            return -1;
        },
        getIntervalDay: function getIntervalDay(e, t) {
            var o = this.getEarlyMorningTimpstamp(e);
            return (this.getEarlyMorningTimpstamp(t) - o) / 864e5;
        },
        getEarlyMorningTimpstamp: function getEarlyMorningTimpstamp(e) {
            var t = new Date(e),
                o = t.getFullYear(),
                n = t.getMonth(),
                i = t.getDate();
            return new Date(o, n, i, 0, 0, 0).getTime();
        },
        convertTimestamp_2_YYMMDD: function convertTimestamp_2_YYMMDD() {
            var e = new Date(time),
                t = "",
                o = e.getFullYear(),
                n = e.getMonth() + 1,
                i = e.getDate();
            return (t += o), (t += n >= 10 ? n : "0" + n), (t += i >= 10 ? i : "0" + i), parseInt(t);
        },
        convertYYMMDD_2_timestamp: function convertYYMMDD_2_timestamp(e) {
            var t = "" + e,
                o = parseInt(t.substring(0, 4)),
                n = parseInt(t.substring(4, 6)),
                i = parseInt(t.substring(6, 8));
            return new Date(o, n, i, 0, 0, 0).getTime();
        },
        formatDate: function formatDate(e, t) {
            void 0 === t && (t = "yyyy-MM-dd hh:mm:ss");
            var o = function o(e) {
                return e < 10 ? "0" + e.toString() : e;
            };
            if ((e instanceof Date || (e = new Date(e)), "yyyy-MM-dd hh:mm:ss" == t)) {
                for (
                    var n = [
                            e.getFullYear(),
                            e.getMonth() + 1,
                            e.getDate(),
                            e.getHours(),
                            e.getMinutes(),
                            e.getSeconds()
                        ],
                        i = 0;
                    i < n.length;
                    i++
                ) {
                    n[i] = o(n[i]);
                }
                return n.slice(0, 3).join("-") + " " + n.slice(3).join(":");
            }
            if ("yyyy-MM-dd" == t) {
                for (n = [e.getFullYear(), e.getMonth() + 1, e.getDate()], i = 0; i < n.length; i++) {
                    n[i] = o(n[i]);
                }
                return n.join("-");
            }
        },
        formatTime: function formatTime(e) {
            var t = Math.floor(e / 3600),
                o = e - 3600 * t,
                n = Math.floor(o / 60),
                i = o % 60,
                r = "";
            return (
                (r += t > 9 ? t : t > 0 ? "0" + t : "00"),
                (r += " : "),
                (r += n > 9 ? n : n > 0 ? "0" + n : "00"),
                (r += " : ") + (i > 9 ? i : i > 0 ? "0" + i : "00")
            );
        },
        formatTime2: function formatTime2(e) {
            var t = Math.floor(e / 60),
                o = e % 60,
                n = "";
            return (n += t > 9 ? t : t > 0 ? "0" + t : "00"), (n += " : ") + (o > 9 ? o : o > 0 ? "0" + o : "00");
        },
        getDateNum: function getDateNum() {
            var e,
                t,
                o = new Date(),
                n = "";
            return (
                (n += o.getFullYear()),
                (n += (e = o.getMonth() + 1) >= 10 ? e : "0" + e),
                (n += (t = o.getDate()) >= 10 ? t : "0" + t),
                parseInt(n)
            );
        },
        isSameDay: function isSameDay(e, t) {
            var o = new Date(e);
            o.setHours(0, 0, 0, 0);
            var n = new Date(t);
            return n.setHours(0, 0, 0, 0), o.getTime() == n.getTime();
        },
        isSameWeek: function isSameWeek(e, t) {
            var o = parseInt(e / 864e5),
                n = parseInt(t / 864e5);
            return parseInt((o + 4) / 7) == parseInt((n + 4) / 7);
        },
        getWhatDay: function getWhatDay(e) {
            return [7, 1, 2, 3, 4, 5, 6][(e ? new Date(e) : new Date()).getDay()];
        },
        getYear: function getYear(e) {
            return (e ? new Date(e) : new Date()).getFullYear();
        },
        getMonth: function getMonth(e) {
            return (e ? new Date(e) : new Date()).getMonth() + 1;
        },
        getDay: function getDay(e) {
            return (e ? new Date(e) : new Date()).getDate();
        },
        getHours: function getHours(e) {
            return (e ? new Date(e) : new Date()).getHours();
        },
        getMinutes: function getMinutes(e) {
            return (e ? new Date(e) : new Date()).getMinutes();
        },
        getSeconds: function getSeconds(e) {
            return (e ? new Date(e) : new Date()).getSeconds();
        },
        getMilliseconds: function getMilliseconds(e) {
            return (e ? new Date(e) : new Date()).getMilliseconds();
        },
        getPassedTime: function getPassedTime(e, t) {
            void 0 === e && (e = 0), void 0 === t && (t = 0);
            var o = t - e;
            return o <= 0 || (o > 0 && o <= 6e4)
                ? "刚刚"
                : o < 36e5
                ? parseInt(o / 6e4) + "分钟前"
                : o < 864e5
                ? parseInt(o / 36e5) + "小时前"
                : o < 2592e6
                ? parseInt(o / 864e5) + "天前"
                : o < 31104e6
                ? parseInt(o / 2592e6) + "月前"
                : parseInt(o / 31104e6) + "年前";
        }
    };
t.exports = n;
