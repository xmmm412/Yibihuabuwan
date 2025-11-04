var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.wait = function (e) {
            return new Promise(function (t) {
                return cc.Canvas.instance.scheduleOnce(t, e);
            });
        }),
        e
    );
})();
o.default = n;
