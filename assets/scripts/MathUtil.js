var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.getRandomInt = function (e, t, o) {
            return (
                void 0 === e && (e = 0),
                void 0 === t && (t = 1),
                void 0 === o && (o = !1),
                o ? Math.floor(Math.random() * (t - e + 1) + e) : Math.floor(Math.random() * (t - e) + e)
            );
        }),
        (e.getPseudoRandomInt = function (e, t) {
            return Math.ceil((((9301 * e + 49297) % 233280) / 233280) * t);
        }),
        (e.getAngle = function (e, t) {
            return Math.atan((t.y - e.y) / (t.x - e.x));
        }),
        (e.getDistance = function (e, t) {
            return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
        }),
        (e.angleToRadian = function (e) {
            return (e * Math.PI) / 180;
        }),
        e
    );
})();
o.default = n;
