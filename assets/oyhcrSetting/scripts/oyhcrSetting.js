var e = require;
var t = module;
var o = exports;
var _r,
    i =
        (this && this.__extends) ||
        ((_r = function r(e, t) {
            return (_r =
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
            _r(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    n =
        (this && this.__decorate) ||
        function (e, t, o, r) {
            var i,
                n = arguments.length,
                c = n < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, r);
            else
                for (var u = e.length - 1; u >= 0; u--) {
                    (i = e[u]) && (c = (n < 3 ? i(c) : n > 3 ? i(t, o, c) : i(t, o)) || c);
                }
            return n > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("Core"),
    u = e("PopupBase"),
    l = e("OyhcrCore"),
    p = cc._decorator,
    f = p.ccclass,
    s = p.property,
    a = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.musicToggle = null), (t.effectToggle = null), (t.shakeToggle = null), (t.clickAudio = null), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                this.registerEvent();
            }),
            (t.prototype.onEnable = function () {
                var e = c.Core.AudioManager.musicVolume > 0,
                    t = c.Core.AudioManager.effectVolume > 0;
                (this.musicToggle.isChecked = e), (this.effectToggle.isChecked = t);
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (t.prototype.registerEvent = function () {
                l.default.EventManager.on("LevelMap_closeView", this.closeView, this);
            }),
            (t.prototype.unregisterEvent = function () {
                l.default.EventManager.off("LevelMap_closeView", this.closeView, this);
            }),
            (t.prototype.init = function () {
                this.initView();
            }),
            (t.prototype.initView = function () {}),
            (t.prototype.onClickClose = function () {
                l.default.AudioManager.playEffect(this.clickAudio), this.closeView();
            }),
            (t.prototype.closeView = function () {
                this.hide();
            }),
            (t.prototype.onClickMusic = function () {
                l.default.AudioManager.playEffect(this.clickAudio);
                var e = c.Core.AudioManager.musicVolume > 0 ? 0 : 1;
                c.Core.AudioManager.setMusicVolume(e);
            }),
            (t.prototype.onClickEffect = function () {
                l.default.AudioManager.playEffect(this.clickAudio);
                var e = c.Core.AudioManager.effectVolume > 0 ? 0 : 1;
                c.Core.AudioManager.setEffectVolume(e);
            }),
            n([s(cc.Toggle)], t.prototype, "musicToggle", void 0),
            n([s(cc.Toggle)], t.prototype, "effectToggle", void 0),
            n([s(cc.Toggle)], t.prototype, "shakeToggle", void 0),
            n([s(cc.AudioClip)], t.prototype, "clickAudio", void 0),
            n([f], t)
        );
    })(u.default);
o.default = a;
