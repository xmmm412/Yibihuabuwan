var e = require;
var t = module;
var o = exports;
var _i4,
    a =
        (this && this.__extends) ||
        ((_i4 = function i(e, t) {
            return (_i4 =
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
            _i4(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    l = e("gameSaveHCRViewControl"),
    d = e("gameSaveHCRGameManager"),
    p = e("gameSaveHCRHomeManager"),
    m = cc._decorator,
    f = m.ccclass,
    u = m.property,
    v = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.mHomeManager = null),
                (t.mGameManager = null),
                (t.mHomeLayer = null),
                (t.mGameLayer = null),
                (t.mCommonLayer = null),
                (t._nowStatu = l.GAME_STATU.INIT),
                t
            );
        }
        return (
            a(t, e),
            (t.prototype.onLoad = function () {
                (s.default.NOW_LV = s.default.getNowLv()), this.init();
            }),
            (t.prototype.start = function () {
                r.Core.PlatformCtrl.loadExpressAd(),
                    this.setGameStatu(l.GAME_STATU.HOME),
                    r.Core.AudioManager.playLocalMusic(c.YJHCR_BUNDLE_NAMES.COMMON, "audio/BGM");
            }),
            (t.prototype.onDestroy = function () {}),
            (t.prototype.setGameStatu = function (e, t) {
                if ((void 0 === t && (t = 1), e != this._nowStatu)) {
                    var o = this.mHomeManager.node,
                        i = this.mGameManager.node;
                    switch (this._nowStatu) {
                        case l.GAME_STATU.HOME:
                    }
                    switch (((this._nowStatu = e), this._nowStatu)) {
                        case l.GAME_STATU.HOME:
                            // r.Core.PlatformCtrl.openBanner(),
                                (o.active = !0),
                                (i.active = !1),
                                this.mHomeManager.updateUI(),
                                l.default.updateSelectLvLayer();
                            break;
                        case l.GAME_STATU.GAME:
                            // r.Core.PlatformCtrl.closeBanner(),
                                (o.active = !1),
                                (i.active = !0),
                                this.mGameManager.gameBegin(t);
                    }
                }
            }),
            (t.prototype.showBanner = function () {}),
            (t.prototype.init = function () {
                l.default.init(this, this.mGameManager, this.mHomeManager),
                    l.default.initPushLayer(this.mHomeLayer, this.mGameLayer, this.mCommonLayer);
            }),
            n([u(p.default)], t.prototype, "mHomeManager", void 0),
            n([u(d.default)], t.prototype, "mGameManager", void 0),
            n([u(cc.Node)], t.prototype, "mHomeLayer", void 0),
            n([u(cc.Node)], t.prototype, "mGameLayer", void 0),
            n([u(cc.Node)], t.prototype, "mCommonLayer", void 0),
            n([f], t)
        );
    })(cc.Component);
o.default = v;
