var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.isDWORD = function (e) {
            return /[^\x00-\xff]/.test(e);
        }),
        e
    );
})();
o.default = n;
