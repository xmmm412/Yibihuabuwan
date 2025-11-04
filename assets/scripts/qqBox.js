var e = require;
var t = module;
var o = exports;
var _n18,
    i =
        (this && this.__extends) ||
        ((_n18 = function n(e, t) {
            return (_n18 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (e, t) {
                        e.__proto__ = t;
                    }) ||
                function (e, t) {
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function o() {
                this.constructor = e;
            }
            _n18(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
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
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("PlaformConfig"),
    s = e("Core"),
    c = cc._decorator,
    l = c.ccclass,
    u =
        (c.property,
        (function (e) {
            function t() {
                return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
                i(t, e),
                (t.prototype.start = function () {
                    s.Core.PlatformCtrl.LIB == a.LIB_TYPE.MINI &&
                    s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.QQminiGame
                        ? (this.node.active = !0)
                        : (this.node.active = !1);
                }),
                (t.prototype.openAd = function () {
                    var e = qq.createAppBox({adUnitId: "b0bbb53c43b030e7a74bde88806f2651"});
                    e.load().then(function () {
                        e.show();
                    });
                }),
                r([l], t)
            );
        })(cc.Component));
o.default = u;
