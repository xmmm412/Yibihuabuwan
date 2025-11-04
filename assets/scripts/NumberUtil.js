var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = e("bignumber"),
    i = (function () {
        function e() {}
        return (
            (e.plus = function (e, t) {
                var o = new n.default(e),
                    i = new n.default(t),
                    r = !1,
                    a = "-1";
                return o.isNaN() || i.isNaN() || ((r = !0), (a = o.plus(i).toFixed())), {success: r, value: a};
            }),
            (e.minus = function (e, t) {
                var o = new n.default(e),
                    i = new n.default(t),
                    r = !1,
                    a = "-1";
                if (o.isNaN() || i.isNaN());
                else {
                    var s = o.minus(i);
                    s.isGreaterThanOrEqualTo(0) && ((r = !0), (a = s.toFixed()));
                }
                return {success: r, value: a};
            }),
            (e.multipliedBy = function (e, t, o) {
                void 0 === o && (o = 0);
                var i = new n.default(e),
                    r = new n.default(t);
                return i.multipliedBy(r).toFixed(o);
            }),
            (e.dividedBy = function (e, t) {
                var o = new n.default(e),
                    i = new n.default(t);
                return o.dividedBy(i).toFixed(3);
            }),
            (e.compare = function (e, t) {
                var o = new n.default(e),
                    i = new n.default(t);
                return o.comparedTo(i);
            }),
            (e.numberFormat = function (e, t) {
                void 0 === t && (t = 2), (e = new n.default(e).toNumber());
                var o,
                    i = [
                        {value: 1, symbol: ""},
                        {value: 1e3, symbol: "K"},
                        {value: 1e6, symbol: "M"},
                        {value: 1e9, symbol: "B"},
                        {value: 1e12, symbol: "T"},
                        {value: 1e15, symbol: "P"},
                        {value: 1e18, symbol: "E"},
                        {value: 1e21, symbol: "Z"},
                        {value: 1e24, symbol: "Y"},
                        {value: 1e27, symbol: "S"},
                        {value: 1e30, symbol: "L"},
                        {value: 1e33, symbol: "X"},
                        {value: 1e36, symbol: "D"},
                        {value: 1e39, symbol: "C"},
                        {value: 1e42, symbol: "H"},
                        {value: 1e45, symbol: "I"},
                        {value: 1e48, symbol: "N"},
                        {value: 1e51, symbol: "aa"},
                        {value: 1e54, symbol: "ab"}
                    ];
                for (o = i.length - 1; o > 0 && !(e >= i[o].value); o--) {}
                var r = Math.pow(10, t);
                return (
                    (Math.floor((e / i[o].value) * r) / r).toString().replace(/\.0+$|(\.[0-9]*[1-9])0+$/, "$1") +
                    i[o].symbol
                );
            }),
            e
        );
    })();
o.default = i;
