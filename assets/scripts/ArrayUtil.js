var e = require;
var t = module;
var o = exports;
var n =
    (this && this.__spreadArrays) ||
    function () {
        for (var e = 0, t = 0, o = arguments.length; t < o; t++) {
            e += arguments[t].length;
        }
        var n = Array(e),
            i = 0;
        for (t = 0; t < o; t++) {
            for (var r = arguments[t], a = 0, s = r.length; a < s; a++, i++) {
                n[i] = r[a];
            }
        }
        return n;
    };
Object.defineProperty(o, "__esModule", {value: !0});
var i = (function () {
    function e() {}
    return (
        (e.copy2DArray = function (e) {
            for (var t = [], o = 0; o < e.length; o++) {
                t.push(e[o].concat());
            }
            return t;
        }),
        (e.fisherYatesShuffle = function (e) {
            for (var t = e.length; t; ) {
                var o = Math.floor(Math.random() * t--),
                    n = e[t];
                (e[t] = e[o]), (e[o] = n);
            }
            return e;
        }),
        (e.confound = function (e) {
            return e.slice().sort(function () {
                return Math.random() - 0.5;
            });
        }),
        (e.flattening = function (e) {
            for (
                ;
                e.some(function (e) {
                    return Array.isArray(e);
                });

            ) {
                e = [].concat.apply([], e);
            }
            return e;
        }),
        (e.combineArrays = function (e, t) {
            return n(e, t);
        }),
        (e.getRandomValueInArray = function (e) {
            return e[Math.floor(Math.random() * e.length)];
        }),
        e
    );
})();
o.default = i;
