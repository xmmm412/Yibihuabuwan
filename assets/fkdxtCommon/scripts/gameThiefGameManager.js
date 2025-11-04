var c = require;
var v = module;
var a = exports;
var _e3,
    P =
        (this && this.__extends) ||
        ((_e3 = function e(c, v) {
            return (_e3 =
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
            _e3(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
    p = c("gameThiefPlayingManager"),
    d = c("gameThiefTouchElem"),
    g = cc._decorator,
    m = g.ccclass,
    i = g.property,
    l = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (v.gPlayingManager = null), (v.gLvLabel = null), (v._lv = -1), (v._EndCallfunc = null), v;
        }
        return (
            P(v, c),
            (v.prototype.start = function () {}),
            (v.prototype.gameBegin = function (c) {
                (this._lv = c),
                    (this.gLvLabel.string = c + ""),
                    (n.default.IS_GAME_END = !0),
                    (n.default.IS_SHIELD_TOUCH_ERROR = !1),
                    (this._EndCallfunc = null),
                    this.gPlayingManager.init(c, function (v) {
                        v.setGamePng(c, d.TOUCH_TAG.INIT);
                    }),
                    1 == c ? this.gPlayingManager.drawLvHint(c) : this.gPlayingManager.clearHint();
            }),
            (v.prototype.gameOver = function (c) {
                var v = this,
                    a = this,
                    e = this.gPlayingManager._lvManager;
                c == d.TOUCH_TAG.SUCCESS
                    ? ((this.gPlayingManager.nowPlayingStatu = p.NOW_PLAYING_STATU.READYEND),
                      (this._EndCallfunc = function () {
                          var v = this;
                          e.setGamePng(a._lv, c),
                              e.hideHands(),
                              setTimeout(function () {
                                  o.default.addGameEndLayer(v._lv, !0);
                              }, 1200);
                      }))
                    : ((this.gPlayingManager.nowPlayingStatu = p.NOW_PLAYING_STATU.END),
                      e.setGamePng(a._lv, c),
                      s.default.openEffect("fail2"),
                      e.hideHands(),
                      setTimeout(function () {
                          o.default.addGameEndLayer(v._lv, !1);
                      }, 1200));
            }),
            (v.prototype.doEndCallfunc = function () {
                var c = this;
                setTimeout(function () {
                    "function" == typeof c._EndCallfunc && c._EndCallfunc(), (c._EndCallfunc = null);
                }, 200);
            }),
            (v.prototype.onClickClose = function () {
                s.default.openEffect("click"), o.default.getManager(o.GAME_STATU.MAIN).setGameStatu(o.GAME_STATU.HOME);
            }),
            (v.prototype.onClickHint = function () {
                var c = this;
                s.default.openEffect("click"),
                    r.Core.PlatformCtrl.openConcealAd(
                        w.LyConcealAdConfig.all_video,
                        function (v) {
                            v
                                ? c.gPlayingManager.drawLvHint(c._lv)
                                : r.Core.LyUtils.showToast("看完视频才能获得视频奖励");
                        },
                        function () {
                            r.Core.LyUtils.showToast("暂无视频");
                        }
                    );
            }),
            (v.prototype.onClickJump = function () {
                var c = this;
                s.default.openEffect("click"),
                    r.Core.PlatformCtrl.openConcealAd(
                        w.LyConcealAdConfig.all_video,
                        function (v) {
                            v
                                ? (c._lv == n.default.NOW_LV ? (c._lv = n.default.addNowLv()) : (c._lv += 1),
                                  c.gameBegin(c._lv))
                                : r.Core.LyUtils.showToast("看完视频才能获得视频奖励");
                        },
                        function () {
                            r.Core.LyUtils.showToast("暂无视频");
                        }
                    );
            }),
            t([i(p.default)], v.prototype, "gPlayingManager", void 0),
            t([i(cc.Label)], v.prototype, "gLvLabel", void 0),
            t([m], v)
        );
    })(cc.Component);
a.default = l;
