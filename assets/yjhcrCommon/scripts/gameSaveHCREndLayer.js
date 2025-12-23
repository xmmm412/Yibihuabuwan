var e = require;
var t = module;
var o = exports;
var _i,
    a =
        (this && this.__extends) ||
        ((_i = function i(e, t) {
            return (_i =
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
            _i(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = e("LyConcealAdConfig"),
    r = e("Core"),
    s = e("gameSaveHCREventManager"),
    l = e("gameSaveHCRGameConfig"),
    d = e("gameSaveHCRGameData"),
    p = e("gameSaveHCRGameUtils"),
    m = e("gameSaveHCRViewControl"),
    f = cc._decorator,
    u = f.ccclass,
    v = f.property,
    g = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.successNode = null),
                (t.contentLabel = null),
                (t.videoSpNode = null),
                (t.adNativeNode = null),
                (t.caidaiAnim = null),
                (t._isSuccess = !0),
                t
            );
        }
        return (
            a(t, e),
            (t.prototype.start = function () {
                this.videoSpNode.active = r.Core.PlatformCtrl.checkIsVideo(c.LyConcealAdConfig.all_video);
            }),
            (t.prototype.onEnable = function () {
                var e = this;
                r.Core.PlatformCtrl.openConcealAd(c.LyConcealAdConfig.enter_end_yjhcr),
                    // r.Core.PlatformCtrl.openBanner(),
                    this.showGameLabel(),
                    setTimeout(function () {
                        e.showExpressAd();
                    }, 20);
            }),
            (t.prototype.showExpressAd = function () {
                var e = r.Core.LyUtils.getNativeAdMsg(
                    this.adNativeNode.width,
                    this.adNativeNode.height,
                    this.adNativeNode.y
                );
                r.Core.PlatformCtrl.showExpressAd(e.width, e.height, e.posY);
            }),
            (t.prototype.onDisable = function () {
                // r.Core.PlatformCtrl.closeBanner();
            }),
            (t.prototype.showGameLabel = function () {
                var e = m.default.getManager(m.GAME_STATU.GAME).level - 1;
                console.log("lv = ", e);
                var t = "";
                switch (e) {
                    case 23:
                    case 63:
                        t = "玩跷跷板时要注意安全哦。";
                        break;
                    case 38:
                        t = "你永远也不会上班迟到了！";
                        break;
                    case 9:
                        t = "这把40米大刀真吓人！";
                        break;
                    case 37:
                        t = "挡住了气波，你真的很强。";
                        break;
                    case 46:
                        t = "可恶的摩托车飞车党。";
                        break;
                    default:
                        t =
                            l.gameSaveHCRGameConfig.LV_RANDOM_LABEL[
                                Math.floor(Math.random() * l.gameSaveHCRGameConfig.LV_RANDOM_LABEL.length)
                            ];
                }
                this.contentLabel.string = t;
            }),
            (t.prototype.init = function (e) {
                var t = this;
                (this._isSuccess = e),
                    p.default.openEffect("success"),
                    setTimeout(function () {
                        t.caidaiAnim.setAnimation(1, "caidai", !1);
                    }, 100);
            }),
            (t.prototype.onClickExit = function () {
                p.default.openEffect("click"),
                    (this.node.active = !1),
                    r.Core.PlatformCtrl.closeExpressAd(),
                    m.default.getManager(m.GAME_STATU.MAIN).setGameStatu(m.GAME_STATU.HOME);
            }),
            (t.prototype.onClickNextLv = function () {
                p.default.openEffect("click"),
                    (this.node.active = !1),
                    r.Core.PlatformCtrl.closeExpressAd(),
                    m.default.getManager(m.GAME_STATU.GAME).doGameAgainLogic();
            }),
            (t.prototype.onClickReserve = function () {
                var e = this;
                p.default.openEffect("click"),
                    r.Core.PlatformCtrl.openConcealAd(
                        c.LyConcealAdConfig.all_video,
                        function (t) {
                            if (t) {
                                e.node.active = !1;
                                var o = Math.random() <= 0.5 ? 1 : 2;
                                d.default.addHintCount(o),
                                    r.Core.LyUtils.showToast("恭喜获得" + o + "个提示道具"),
                                    r.Core.PlatformCtrl.closeExpressAd(),
                                    s.default.emit("nextGame");
                            } else r.Core.LyUtils.showToast("看完视频才能获得奖励哦");
                        },
                        function () {
                            r.Core.LyUtils.showToast("暂无视频");
                        }
                    );
            }),
            n([v(cc.Node)], t.prototype, "successNode", void 0),
            n([v(cc.Label)], t.prototype, "contentLabel", void 0),
            n([v(cc.Node)], t.prototype, "videoSpNode", void 0),
            n([v(cc.Node)], t.prototype, "adNativeNode", void 0),
            n([v(sp.Skeleton)], t.prototype, "caidaiAnim", void 0),
            n([u], t)
        );
    })(cc.Component);
o.default = g;
