var c = require;
var v = module;
var a = exports;
var _e6,
    P =
        (this && this.__extends) ||
        ((_e6 = function e(c, v) {
            return (_e6 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (c, v) {
                        c.__proto__ = v;
                    }) ||
                function (c, v) {
                    for (var a in v) {
                        Object.prototype.hasOwnProperty.call(v, a) && (c[a] = v[a]);
                    }
                })(c, v);
        }),
        function (c, v) {
            function a() {
                this.constructor = c;
            }
            _e6(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
        }),
    t =
        (this && this.__decorate) ||
        function (c, v, a, e) {
            var P,
                t = arguments.length,
                w = t < 3 ? v : null === e ? (e = Object.getOwnPropertyDescriptor(v, a)) : e;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                w = Reflect.decorate(c, v, a, e);
            else
                for (var r = c.length - 1; r >= 0; r--) {
                    (P = c[r]) && (w = (t < 3 ? P(w) : t > 3 ? P(v, a, w) : P(v, a)) || w);
                }
            return t > 3 && w && Object.defineProperty(v, a, w), w;
        };
Object.defineProperty(a, "__esModule", {value: !0});
var w = c("Core"),
    r = c("AllGameConfigs"),
    n = c("gameThiefViewControl"),
    s = c("gameThiefGameManager"),
    o = c("gameThiefHomeManager"),
    p = cc._decorator,
    d = p.ccclass,
    g = p.property,
    m = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (
                (v.mHomeManager = null),
                (v.mGameManager = null),
                (v.mHomeLayer = null),
                (v.mGameLayer = null),
                (v.mCommonLayer = null),
                (v._nowStatu = n.GAME_STATU.INIT),
                v
            );
        }
        return (
            P(v, c),
            (v.prototype.onLoad = function () {
                this.init(), w.Core.PlatformCtrl.loadExpressAd();
            }),
            (v.prototype.start = function () {
                this.setGameStatu(n.GAME_STATU.HOME),
                    w.Core.AudioManager.playLocalMusic(r.FKDXT_BUNDLE_NAMES.COMMON, "audio/BGM");
            }),
            (v.prototype.setGameStatu = function (c, v) {
                if ((void 0 === v && (v = 1), c != this._nowStatu)) {
                    var a = this.mHomeManager.node,
                        e = this.mGameManager.node;
                    switch (this._nowStatu) {
                        case n.GAME_STATU.HOME:
                    }
                    switch (((this._nowStatu = c), this._nowStatu)) {
                        case n.GAME_STATU.HOME:
                            // w.Core.PlatformCtrl.openBanner(), 
                            (a.active = !0), (e.active = !1);
                            break;
                        case n.GAME_STATU.GAME:
                            // w.Core.PlatformCtrl.closeBanner(),
                                (a.active = !1),
                                (e.active = !0),
                                n.default.hideSelectLvLayer(),
                                this.mGameManager.gameBegin(v);
                    }
                }
            }),
            (v.prototype.init = function () {
                n.default.init(this, this.mGameManager, this.mHomeManager),
                    n.default.initPushLayer(this.mHomeLayer, this.mGameLayer, this.mCommonLayer);
            }),
            t([g(o.default)], v.prototype, "mHomeManager", void 0),
            t([g(s.default)], v.prototype, "mGameManager", void 0),
            t([g(cc.Node)], v.prototype, "mHomeLayer", void 0),
            t([g(cc.Node)], v.prototype, "mGameLayer", void 0),
            t([g(cc.Node)], v.prototype, "mCommonLayer", void 0),
            t([d], v)
        );
    })(cc.Component);
a.default = m;
