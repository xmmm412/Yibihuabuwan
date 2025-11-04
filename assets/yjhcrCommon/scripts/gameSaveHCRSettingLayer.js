var e = require;
var t = module;
var o = exports;
var _i7,
    a =
        (this && this.__extends) ||
        ((_i7 = function i(e, t) {
            return (_i7 =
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
            _i7(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    n =
        (this && this.__decorate) ||
        function (e, t, o, i) {
            var a,
                n = arguments.length,
                c = n < 3 ? t : null === i ? (i = Object.getOwnPropertyDescriptor(t, o)) : i;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, i);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (a = e[r]) && (c = (n < 3 ? a(c) : n > 3 ? a(t, o, c) : a(t, o)) || c);
                }
            return n > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("AllGameConfigs"),
    r = e("Core"),
    s = e("gameSaveHCRGameUtils"),
    l = e("LyConcealAdConfig"),
    d = cc._decorator,
    p = d.ccclass,
    m = d.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.musicNode = null),
                (t.effectNode = null),
                (t.adNativeNode = null),
                (t._bmusic = !1),
                (t._beffect = !1),
                t
            );
        }
        return (
            a(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                var e = this;
                (this._bmusic = r.Core.AudioManager.musicVolume > 0),
                    (this._beffect = r.Core.AudioManager.effectVolume > 0),
                    this.updateMusicSwitch(),
                    this.updateEffectSwitch(),
                    setTimeout(function () {
                        var t = r.Core.LyUtils.getNativeAdMsg(
                            e.adNativeNode.width,
                            e.adNativeNode.height,
                            e.adNativeNode.y
                        );
                        r.Core.PlatformCtrl.showExpressAd(t.width, t.height, t.posY);
                    }, 20),
                    r.Core.PlatformCtrl.openConcealAd(l.LyConcealAdConfig.enter_setting_yjhcr);
            }),
            (t.prototype.onDisable = function () {
                r.Core.PlatformCtrl.closeExpressAd();
            }),
            (t.prototype.updateMusicSwitch = function () {
                var e = this.musicNode.getChildByName("open"),
                    t = this.musicNode.getChildByName("close");
                (e.active = this._bmusic), (t.active = !this._bmusic);
            }),
            (t.prototype.updateEffectSwitch = function () {
                var e = this.effectNode.getChildByName("open"),
                    t = this.effectNode.getChildByName("close");
                (e.active = this._beffect), (t.active = !this._beffect);
            }),
            (t.prototype.openBgMusic = function () {
                r.Core.AudioManager.playLocalMusic(c.YJHCR_BUNDLE_NAMES.COMMON, "audio/BGM");
            }),
            (t.prototype.onClickMusic = function () {
                s.default.openEffect("click"), (this._bmusic = !this._bmusic);
                var e = this._bmusic ? 1 : 0;
                r.Core.AudioManager.setMusicVolume(e), this.updateMusicSwitch();
            }),
            (t.prototype.onClickEffect = function () {
                s.default.openEffect("click"), (this._beffect = !this._beffect);
                var e = this._beffect ? 1 : 0;
                r.Core.AudioManager.setEffectVolume(e), this.updateEffectSwitch();
            }),
            (t.prototype.onClickClose = function () {
                s.default.openEffect("click"), (this.node.active = !1);
            }),
            n([m(cc.Node)], t.prototype, "musicNode", void 0),
            n([m(cc.Node)], t.prototype, "effectNode", void 0),
            n([m(cc.Node)], t.prototype, "adNativeNode", void 0),
            n([p], t)
        );
    })(cc.Component);
o.default = f;
