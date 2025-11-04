var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.getTimestamp = function () {
            return new Date().getTime();
        }),
        (e.getDate = function () {
            return new Date().toLocaleDateString();
        }),
        (e.getTargetTimestamp = function (e, t, o) {
            void 0 === e && (e = 0), void 0 === t && (t = 0), void 0 === o && (o = 0);
            var n = new Date(new Date().toLocaleDateString()).getTime();
            return new Date(n + 1e3 * (3600 * e + 60 * t + o)).getTime();
        }),
        (e.msToHMS = function (e, t, o) {
            void 0 === t && (t = ":"), void 0 === o && (o = !0);
            var n = Math.floor(e / 36e5),
                i = Math.floor((e - 36e5 * n) / 6e4),
                r = Math.floor((e - 36e5 * n - 6e4 * i) / 1e3);
            return (
                (0 !== n || o ? n.toString().padStart(2, "0") + ":" : "") +
                i.toString().padStart(2, "0") +
                t +
                r.toString().padStart(2, "0")
            );
        }),
        (e.isNewDay = function (e, t) {
            var o = new Date(e),
                n = new Date(t),
                i = !1;
            return (
                (o.getFullYear() == n.getFullYear() && o.getMonth() == n.getMonth() && o.getDay() == n.getDay()) ||
                    (i = !0),
                i
            );
        }),
        (e.diffTime = function (e, t) {
            var o = t - e,
                n = Math.floor(o / 864e5),
                i = o % 864e5,
                r = Math.floor(i / 36e5),
                a = i % 36e5,
                s = Math.floor(a / 6e4),
                c = a % 6e4,
                l = Math.round(c / 1e3),
                u = [0, 0, 0, 0],
                f = l + "秒";
            return (
                (u[3] = l),
                s > 0 && ((f = s + "分" + f), (u[2] = s)),
                r > 0 && ((f = r + "小时" + f), (u[1] = r)),
                n > 0 && ((f = n + "天" + f), (u[0] = n)),
                {returnStr: f, timeArr: u}
            );
        }),
        e
    );
})();
o.default = n;
