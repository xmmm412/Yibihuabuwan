var e = require;
var t = module;
var o = exports;
var _n21,
    i =
        (this && this.__extends) ||
        ((_n21 = function n(e, t) {
            return (_n21 =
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
            _n21(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    c = e("ttUtils"),
    l = cc._decorator,
    u = l.ccclass,
    f =
        (l.property,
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
                    window.tt.showFavoriteGuide({
                        type: "bar",
                        position: "overtab",
                        success: function success(e) {
                            var t = e.isFavorited;
                            console.log("isFavorited", t),
                                s.Core.LyUtils.showToast("收藏成功"),
                                c.ttUtils.ordinaryObjectEvent("user_collection", {ret: "success"});
                        },
                        fail: function fail() {
                            console.log("自定义弹窗展示失败"),
                                s.Core.LyUtils.showToast("收藏成功"),
                                c.ttUtils.ordinaryObjectEvent("user_collection", {ret: "fail"});
                        }
                    });
                }),
                r([u], t)
            );
        })(cc.Component));
o.default = f;
