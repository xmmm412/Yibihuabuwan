var e = require;
var t = module;
var o = exports;
var _n2,
    r =
        (this && this.__extends) ||
        ((_n2 = function n(e, t) {
            return (_n2 =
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
            _n2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var r,
                i = arguments.length,
                c = i < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, n);
            else
                for (var l = e.length - 1; l >= 0; l--) {
                    (r = e[l]) && (c = (i < 3 ? r(c) : i > 3 ? r(t, o, c) : r(t, o)) || c);
                }
            return i > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("OyhcrCore"),
    l = e("oyhcrScrollViewVisiableAreaRenderCtrl"),
    s = e("PopupBase"),
    a = cc._decorator,
    u = a.ccclass,
    p = a.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.scrollViewVisiableAreaRenderCtrl = null), (t.clickAudio = null), t;
        }
        return (
            r(t, e),
            (t.prototype.onLoad = function () {
                this.registerEvent();
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (t.prototype.registerEvent = function () {
                c.default.EventManager.on("LevelMap_closeView", this.closeView, this);
            }),
            (t.prototype.unregisterEvent = function () {
                c.default.EventManager.off("LevelMap_closeView", this.closeView, this);
            }),
            (t.prototype.init = function () {
                this.initView();
            }),
            (t.prototype.initView = function () {
                this.scrollViewVisiableAreaRenderCtrl.onFramingLoadBtnClick();
            }),
            (t.prototype.onClickClose = function () {
                c.default.AudioManager.playEffect(this.clickAudio), this.closeView();
            }),
            (t.prototype.closeView = function () {
                this.closeAD(), this.hide();
            }),
            (t.prototype.closeAD = function () {}),
            i([p(l.default)], t.prototype, "scrollViewVisiableAreaRenderCtrl", void 0),
            i([p(cc.AudioClip)], t.prototype, "clickAudio", void 0),
            i([u], t)
        );
    })(s.default);
o.default = f;
