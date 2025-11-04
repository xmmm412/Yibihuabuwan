var e = require;
var t = module;
var o = exports;
var n;
Object.defineProperty(o, "__esModule", {value: !0}),
    (o.Logger = void 0),
    (function (e) {
        var t,
            o = new Map();
        function n(e, t, o) {
            l(e, t, "color:#ee7700;", o);
        }
        function i(e, t, o) {
            l(e, t, "color:Violet;", o);
        }
        function r(e, t, o) {
            l(e, t, "color:#3a5fcd;", o);
        }
        function a(e, t, o) {
            l(e, t, "color:green;", o);
        }
        function s(e, t, o) {
            l(e, t, "color:gray;", o);
        }
        function c(e) {
            o.has(e) || o.set(e, !0);
        }
        function l(e, t, n, i) {
            if (o.has(e)) {
                var r = console.log || cc.log;
                i
                    ? r.call(null, "%c%s%s%s:%s%o", n, f(), "[" + e + "]", u(5), i, t)
                    : r.call(null, "%c%s%s%s:%o", n, f(), "[" + e + "]", u(5), t);
            }
        }
        function u(e) {
            var t = new Error().stack.split("\n"),
                o = [];
            t.forEach(function (e) {
                var t,
                    n = (e = e.substring(7)).split(" ");
                n.length < 2 ? o.push(n[0]) : o.push((((t = {})[n[0]] = n[1]), t));
            });
            var n,
                i = [],
                r = [];
            if (e < o.length - 1)
                for (var a in o[e]) {
                    if (2 == (r = a.split(".")).length) i = r.concat();
                    else {
                        var s = (n = o[e][a]).lastIndexOf("/"),
                            c = n.lastIndexOf(".");
                        if (s > -1 && c > -1) {
                            var l = n.substring(s + 1, c);
                            i.push(l);
                        } else i.push(n);
                    }
                }
            return 1 == i.length ? "[" + i[0] + ".ts]" : 2 == i.length ? "[" + i[0] + ".ts->" + i[1] + "]" : "";
        }
        function f() {
            var e = new Date(),
                t = e.getHours().toString(),
                o = "";
            return (
                (o += (1 == t.length ? "0" + t : t) + ":"),
                (o += (1 == (t = e.getMinutes().toString()).length ? "0" + t : t) + ":"),
                (o += (1 == (t = e.getSeconds().toString()).length ? "0" + t : t) + ":"),
                1 == (t = e.getMilliseconds().toString()).length && (t = "00" + t),
                2 == t.length && (t = "0" + t),
                "[" + (o += t) + "]"
            );
        }
        (function (e) {
            (e.Net = "Net"),
                (e.Model = "Model"),
                (e.Business = "Business"),
                (e.View = "View"),
                (e.Config = "Config"),
                (e.Trace = "Trace");
        })(t || (t = {})),
            (e.init = function () {
                c(t.Net), c(t.Model), c(t.Business), c(t.View), c(t.Config), c(t.Trace);
            }),
            (e.start = function () {
                console.time("Time");
            }),
            (e.end = function () {
                console.timeEnd("Time");
            }),
            (e.table = function (e) {
                o.has(t.Trace) && console.table(e);
            }),
            (e.trace = function (e, o) {
                l(t.Trace, e, "", o);
            }),
            (e.logNet = function (e, o) {
                n(t.Net, e, o);
            }),
            (e.logModel = function (e, o) {
                i(t.Model, e, o);
            }),
            (e.logBusiness = function (e, o) {
                r(t.Business, e, o);
            }),
            (e.logView = function (e, o) {
                a(t.View, e, o);
            }),
            (e.logConfig = function (e, o) {
                s(t.Config, e, o);
            }),
            (e.erroring = function (e) {
                cc.error("[ERROR]" + e);
            }),
            (e.warning = function (e) {
                cc.warn("[WARN]:" + e);
            });
    })((n = o.Logger || (o.Logger = {}))),
    n.init();
