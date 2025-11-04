var e = require;
var t = module;
var o = exports;
var _n25,
    i =
        (this && this.__extends) ||
        ((_n25 = function n(e, t) {
            return (_n25 =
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
            _n25(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    c = e("wxModule"),
    l = cc._decorator,
    u = l.ccclass,
    f = l.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.boxType = 1), t;
        }
        return (
            i(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.WeChatGame
                    ? ((this.node.active = !0), this.openAd())
                    : (this.node.active = !1);
            }),
            (t.prototype.onDisable = function () {
                c.wxModule.closeCustomAd(3);
            }),
            (t.prototype.openAd = function () {
                var e = cc.view.getFrameSize();
                c.wxModule.openCustomAd(3, 0, 0.6 * e.height);
            }),
            r([f(cc.Integer)], t.prototype, "boxType", void 0),
            r([u], t)
        );
    })(cc.Component);
o.default = d;
