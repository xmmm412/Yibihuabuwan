var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.set = function (e, t) {
            var o = "object" == (typeof t === "undefined" ? "undefined" : typeof t) ? JSON.stringify(t) : t;
            cc.sys.localStorage.setItem(e, o);
        }),
        (e.get = function (e, t) {
            void 0 === t && (t = !0);
            var o = cc.sys.localStorage.getItem(e);
            if (null !== o) {
                if (t)
                    try {
                        return JSON.parse(o);
                    } catch (n) {
                        return o;
                    }
                return o;
            }
            return null;
        }),
        (e.remove = function (e) {
            cc.sys.localStorage.removeItem(e);
        }),
        e
    );
})();
o.default = n;
