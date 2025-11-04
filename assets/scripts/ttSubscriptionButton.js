var e = require;
var t = module;
var o = exports;
var _n22,
    i =
        (this && this.__extends) ||
        ((_n22 = function n(e, t) {
            return (_n22 =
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
            _n22(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
                (t.prototype.start = function () {}),
                (t.prototype.onEnable = function () {
                    s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.TouTiaoGame
                        ? (this.node.active = !0)
                        : (this.node.active = !1);
                }),
                (t.prototype.onClickBtn = function () {
                    window.tt.requestSubscribeMessage({
                        tmplIds: [
                            "MSG12951139654277c6102d8ce236be8d1d4833d13721",
                            "MSG12951fee31d1e607c874a8aade2db47ddb66d13723",
                            "MSG12951137638548ce26251add50aed4eedb25c13715"
                        ],
                        success: function success() {},
                        fail: function fail() {},
                        complete: function complete(e) {
                            console.log("tt.requestSubscribeMessage API调用完成: ", e),
                                s.Core.LyUtils.showToast("订阅成功");
                        }
                    });
                }),
                r([l], t)
            );
        })(cc.Component));
o.default = u;
