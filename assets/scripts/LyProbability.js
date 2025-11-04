var e = require;
var t = module;
var o = exports;
var n =
    (this && this.__decorate) ||
    function (e, t, o, n) {
        var i,
            r = arguments.length,
            a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
        if (
            "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
            "function" == typeof Reflect.decorate
        )
            a = Reflect.decorate(e, t, o, n);
        else
            for (var s = e.length - 1; s >= 0; s--) {
                (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
            }
        return r > 3 && a && Object.defineProperty(t, o, a), a;
    };
Object.defineProperty(o, "__esModule", {value: !0}), (o.LyProbability = void 0);
var i = cc._decorator.ccclass,
    r = (function () {
        function e() {}
        return (
            (e.getResult = function (e, t) {
                if (0 == t) return !1;
                if (t == this.max) return !0;
                this.staticWeights[e] ||
                    (this.staticWeights[e] = [
                        {num: t, bol: !0},
                        {num: this.max - t, bol: !1}
                    ]),
                    this.dynamicWeights[e] ||
                        (this.dynamicWeights[e] = [
                            {num: 0, bol: !0},
                            {num: 0, bol: !1}
                        ]);
                for (var o = 0; o < this.dynamicWeights[e].length; o++) {
                    this.dynamicWeights[e][o].num += this.staticWeights[e][o].num;
                }
                var n = this.getMax(this.dynamicWeights[e]);
                return (n.num -= this.max), n.bol;
            }),
            (e.getMax = function (e) {
                var t = Math.max.apply(
                    Math,
                    e.map(function (e) {
                        return e.num;
                    })
                );
                for (var o in (console.log(t), e)) {
                    if (e[o].num == t) return e[o];
                }
            }),
            (e.staticWeights = {}),
            (e.dynamicWeights = {}),
            (e.max = 100),
            n([i], e)
        );
    })();
o.LyProbability = r;
