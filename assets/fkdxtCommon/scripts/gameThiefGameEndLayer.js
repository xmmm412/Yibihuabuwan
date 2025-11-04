var c = require;
var v = module;
var a = exports;
var _e2,
    P =
        (this && this.__extends) ||
        ((_e2 = function e(c, v) {
            return (_e2 =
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
            _e2(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
var w = c("LyConcealAdConfig"),
    r = c("Core"),
    n = c("gameThiefGameData"),
    s = c("gameThiefGameUtils"),
    o = c("gameThiefViewControl"),
    p = cc._decorator,
    d = p.ccclass,
    g = p.property,
    m = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (
                (v.successNode = null),
                (v.failNode = null),
                (v.maskSpriteNode = null),
                (v.adNativeNode = null),
                (v._nowLv = -1),
                (v._isSuccess = !1),
                (v._isCloseLayer = !0),
                v
            );
        }
        return (
            P(v, c),
            (v.prototype.start = function () {}),
            (v.prototype.updateUI = function (c, v) {
                r.Core.PlatformCtrl.openBanner(),
                    (this._isCloseLayer = !1),
                    (n.default.IS_GAME_END = !0),
                    (this._nowLv = c),
                    (this._isSuccess = v),
                    (this.successNode.active = v),
                    (this.failNode.active = !v),
                    v ? this.doSuccessLogic() : this.doFailLogic(),
                    this.addGameLayer();
            }),
            (v.prototype.onDisable = function () {
                (this._isCloseLayer = !0), r.Core.PlatformCtrl.closeExpressAd();
            }),
            (v.prototype.addGameLayer = function () {
                var c = this.maskSpriteNode.getChildByName("elem");
                c.removeAllChildren();
                var v = o.default.getManager(o.GAME_STATU.GAME).gPlayingManager.pLvNode.children[0];
                (v.parent = c), (v.x = 0), (v.y = 0), (v.scale = 0.4);
            }),
            (v.prototype.addLv = function () {
                this._nowLv == n.default.NOW_LV ? (this._nowLv = n.default.addNowLv()) : (this._nowLv += 1);
            }),
            (v.prototype.openExpressAd = function () {
                if (!this._isCloseLayer) {
                    var c = r.Core.LyUtils.getNativeAdMsg(
                        this.adNativeNode.width,
                        this.adNativeNode.height,
                        this.adNativeNode.y
                    );
                    r.Core.PlatformCtrl.showExpressAd(c.width, c.height, c.posY);
                }
            }),
            (v.prototype.doSuccessLogic = function () {
                this._nowLv >= 5
                    ? (r.Core.PlatformCtrl.openConcealAd(w.LyConcealAdConfig.enter_end_fkdxt), this.openExpressAd())
                    : this.openExpressAd(),
                    this.addLv();
            }),
            (v.prototype.doFailLogic = function () {
                r.Core.PlatformCtrl.openConcealAd(w.LyConcealAdConfig.enter_failEnd_fkdxt), this.openExpressAd();
            }),
            (v.prototype.onClickJump = function () {
                var c = this;
                s.default.openEffect("click"),
                    r.Core.PlatformCtrl.openConcealAd(
                        w.LyConcealAdConfig.all_video,
                        function (v) {
                            v
                                ? (c.addLv(),
                                  (c.node.active = !1),
                                  o.default.getManager(o.GAME_STATU.GAME).gameBegin(c._nowLv))
                                : r.Core.LyUtils.showToast("看完视频才能获得视频奖励");
                        },
                        function () {
                            r.Core.LyUtils.showToast("暂无视频");
                        }
                    );
            }),
            (v.prototype.onClickAgain = function () {
                s.default.openEffect("click"),
                    (this.node.active = !1),
                    o.default.getManager(o.GAME_STATU.GAME).gameBegin(this._nowLv);
            }),
            (v.prototype.onClickContinue = function () {
                s.default.openEffect("click"), (this.node.active = !1);
                var c = o.default.getManager(o.GAME_STATU.GAME);
                r.Core.PlatformCtrl.openBanner(), c.gameBegin(this._nowLv);
            }),
            (v.prototype.onClickHome = function () {
                s.default.openEffect("click"),
                    (this.node.active = !1),
                    o.default.getManager(o.GAME_STATU.MAIN).setGameStatu(o.GAME_STATU.HOME);
            }),
            t([g(cc.Node)], v.prototype, "successNode", void 0),
            t([g(cc.Node)], v.prototype, "failNode", void 0),
            t([g(cc.Node)], v.prototype, "maskSpriteNode", void 0),
            t([g(cc.Node)], v.prototype, "adNativeNode", void 0),
            t([d], v)
        );
    })(cc.Component);
a.default = m;
