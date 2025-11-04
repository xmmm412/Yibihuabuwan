var e = require;
var t = module;
var o = {
    formatNum: function formatNum(e) {
        var t = "",
            o = 0;
        if (-1 == e.indexOf(".")) {
            for (var n = e.length - 1; n >= 0; n--) {
                (t = o % 3 == 0 && 0 != o ? e.charAt(n) + "," + t : e.charAt(n) + t), o++;
            }
            return t;
        }
        for (n = e.indexOf(".") - 1; n >= 0; n--) {
            (t = o % 3 == 0 && 0 != o ? e.charAt(n) + "," + t : e.charAt(n) + t), o++;
        }
        return t + (e + "00").substr((e + "00").indexOf("."), 3);
    },
    formatNumWithUnit: function formatNumWithUnit(e) {
        var t = parseFloat(e),
            o = "";
        if ("number" == typeof t) {
            for (var n = t, i = 0, r = t >= 1e4 ? 2 : 0; n >= 1e4; ) {
                (n /= 1e4), i++;
            }
            o =
                n.toFixed(r) +
                [
                    "",
                    "万",
                    "亿",
                    "兆",
                    "京",
                    "垓",
                    "秭",
                    "穰",
                    "沟",
                    "涧",
                    "正",
                    "载",
                    "极",
                    "归",
                    "僧",
                    "那",
                    "思",
                    "猴",
                    "格"
                ][i];
        }
        return o;
    },
    encrypt: function encrypt(e, t) {
        if ((void 0 === t && (t = [0]), !(t instanceof Array))) return e;
        for (var n = e; t.length > 0; ) {
            switch (t.shift()) {
                case 0:
                    n = o._encrypt_normal(n);
            }
        }
        return n;
    },
    decrypt: function decrypt(e, t) {
        if ((void 0 === t && (t = [0]), !(t instanceof Array))) return e;
        for (var n = e; t.length > 0; ) {
            switch (t.pop()) {
                case 0:
                    n = o._decrypt_normal(n);
            }
        }
        return n;
    },
    _encrypt_normal: function _encrypt_normal(e) {
        for (var t = String.fromCharCode(e.charCodeAt(0) + e.length), o = 1; o < e.length; o++) {
            t += String.fromCharCode(e.charCodeAt(o) + e.charCodeAt(o - 1));
        }
        return escape(t);
    },
    _decrypt_normal: function _decrypt_normal(e) {
        e = unescape(e);
        for (var t = String.fromCharCode(e.charCodeAt(0) - e.length), o = 1; o < e.length; o++) {
            t += String.fromCharCode(e.charCodeAt(o) - t.charCodeAt(o - 1));
        }
        return t;
    }
};
t.exports = o;
