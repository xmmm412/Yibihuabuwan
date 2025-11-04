var e = require;
var t = module;
var o = exports;
var _i3,
    a =
        (this && this.__extends) ||
        ((_i3 = function i(e, t) {
            return (_i3 =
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
            _i3(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    s = e("gameSaveHCRGameData"),
    l = e("gameSaveHCRGameUtils"),
    d = e("gameSaveHCRViewControl"),
    p = e("LyConcealAdConfig"),
    m = cc._decorator,
    f = m.ccclass,
    u = m.property,
    v = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.lbl_level = null), (t.logoSprite = null), (t.logoSpriteFrames = []), (t.adNativeNode = null), t;
        }
        return (
            a(t, e),
            (t.prototype.onLoad = function () {}),
            (t.prototype.updateUI = function () {
                this.lbl_level.string = "第 " + s.default.NOW_LV + " 关";
            }),
            (t.prototype.onClickBegin = function () {
                l.default.openEffect("click"),
                    r.Core.PlatformCtrl.openConcealAd(p.LyConcealAdConfig.click_begin_yjhcr),
                    d.default.getManager(d.GAME_STATU.MAIN).setGameStatu(d.GAME_STATU.GAME, s.default.NOW_LV);
            }),
            (t.prototype.onClickSelectLv = function () {
                l.default.openEffect("click"), d.default.addSelectLvLayer();
            }),
            (t.prototype.onClickSetting = function () {
                l.default.openEffect("click"), d.default.addSettingLayer();
            }),
            (t.prototype.onClickExit = function () {
                l.default.openEffect("click"),
                    (cc.director.getPhysicsManager().enabled = !1),
                    c.AllGameConfigs.toHomeScene(c.ALL_GAME_NAME.yjhcr);
            }),
            n([u(cc.Label)], t.prototype, "lbl_level", void 0),
            n([u(cc.Sprite)], t.prototype, "logoSprite", void 0),
            n([u(cc.SpriteFrame)], t.prototype, "logoSpriteFrames", void 0),
            n([u(cc.Node)], t.prototype, "adNativeNode", void 0),
            n([f], t)
        );
    })(cc.Component);
o.default = v;
