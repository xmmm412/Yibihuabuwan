var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.isObject = function (e) {
            return "[object Object]" === Object.prototype.toString.call(e);
        }),
        (e.deepCopy = function (e) {
            if (null == e || "object" != (typeof e === "undefined" ? "undefined" : typeof e)) return e;
            var t = null;
            if (e instanceof Date) return (t = new Date()).setTime(e.getTime()), t;
            if (e instanceof Array) {
                t = [];
                for (var o = 0, n = e.length; o < n; o++) {
                    t[o] = this.deepCopy(e[o]);
                }
                return t;
            }
            if (e instanceof Object) {
                for (var i in ((t = {}), e)) {
                    e.hasOwnProperty(i) && (t[i] = this.deepCopy(e[i]));
                }
                return t;
            }
            console.warn("不支持的类型：" + t);
        }),
        (e.copy = function (e) {
            return JSON.parse(JSON.stringify(e));
        }),
        e
    );
})();
o.default = n;
