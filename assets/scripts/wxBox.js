var e = require;
var t = module;
var o = exports;
var _n26,
    i =
        (this && this.__extends) ||
        ((_n26 = function n(e, t) {
            return (_n26 =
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
            _n26(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = e("LyConcealAdConfig"),
    s = e("PlaformConfig"),
    c = e("Core"),
    l = e("wxModule"),
    u = cc._decorator,
    f = u.ccclass,
    d = u.property,
    p = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.boxType = 1), (t.delayShowTime = 100), (t.canClick = !1), (t.initShow = !1), t;
        }
        return (
            i(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                c.Core.PlatformCtrl.getPlatformType() == s.PLATFORM.WeChatGame
                    ? ((this.node.active = !0), this.initShow && this.openAd())
                    : (this.node.active = !1);
            }),
            (t.prototype.onDisable = function () {
                this.initShow && l.wxModule.closeCustomAd(this.boxType);
            }),
            (t.prototype.openAd = function () {
                var e = this;
                1 != c.Core.PlatformCtrl.getObtainGameControlValue(a.LyConcealAdConfig.ShowCustomAd) &&
                    setTimeout(function () {
                        var t = c.Core.LyUtils.getAdPosByNode(e.node),
                            o = cc.view.getFrameSize(),
                            n = (o.height, t.left);
                        2 == e.boxType && (n = (2 * o.width) / 25), l.wxModule.openCustomAd(e.boxType, n, t.top);
                    }, this.delayShowTime);
            }),
            (t.prototype.onClickAd = function () {
                if (this.canClick) {
                    var e = c.Core.LyUtils.getAdPosByNode(this.node),
                        t = cc.view.getFrameSize(),
                        o = (t.height, e.left);
                    2 == this.boxType && (o = (2 * t.width) / 25), l.wxModule.openCustomAd(this.boxType, o, e.top);
                }
            }),
            r([d(cc.Integer)], t.prototype, "boxType", void 0),
            r([d(cc.Integer)], t.prototype, "delayShowTime", void 0),
            r([d(cc.Boolean)], t.prototype, "canClick", void 0),
            r([d(cc.Boolean)], t.prototype, "initShow", void 0),
            r([f], t)
        );
    })(cc.Component);
o.default = p;
