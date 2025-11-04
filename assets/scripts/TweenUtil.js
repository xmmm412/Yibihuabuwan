var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.flip = function (e, t, o, n) {
            return new Promise(function (i) {
                var r = t / 2;
                cc.tween(e)
                    .parallel(cc.tween().to(r, {scaleX: 0}, {easing: "sineIn"}), cc.tween().to(r, {skewY: -10}))
                    .set({skewY: 10})
                    .call(function () {
                        o && o();
                    })
                    .parallel(cc.tween().to(r, {scaleX: 1}, {easing: "sineOut"}), cc.tween().to(r, {skewY: 0}))
                    .call(function () {
                        n && n(), i();
                    })
                    .start();
            });
        }),
        e
    );
})();
o.default = n;
