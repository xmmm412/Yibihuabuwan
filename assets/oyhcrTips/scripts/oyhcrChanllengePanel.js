var e = require;
var t = module;
var o = exports;
var _r,
    n =
    (this && this.__extends) ||
    ((_r = function r(e, t) {
            return (_r =
                Object.setPrototypeOf ||
                ({ __proto__: [] }
                    instanceof Array &&
                    function(e, t) {
                        e.__proto__ = t;
                    }) ||
                function(e, t) {
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function(e, t) {
            function o() {
                this.constructor = e;
            }
            _r(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    i =
    (this && this.__decorate) ||
    function(e, t, o, r) {
        var n,
            i = arguments.length,
            c = i < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, o)) : r;
        if (
            "object" == (typeof Reflect === "undefined" ? "undefined" : typeof(Reflect)) &&
            "function" == typeof Reflect.decorate
        )
            c = Reflect.decorate(e, t, o, r);
        else
            for (var s = e.length - 1; s >= 0; s--) {
                (n = e[s]) && (c = (i < 3 ? n(c) : i > 3 ? n(t, o, c) : n(t, o)) || c);
            }
        return i > 3 && c && Object.defineProperty(t, o, c), c;
    };
Object.defineProperty(o, "__esModule", { value: !0 }), (o.oyhcrChanllengePanel = void 0);
var c = e("LyConcealAdConfig"),
    s = e("Core"),
    a = e("AllGameConfigs"),
    l = e("OyhcrGameConfig"),
    p = e("OyhcrUserInfo"),
    f = cc._decorator,
    d = f.ccclass,
    C = f.property,
    u = (function(e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.m_btnVideo = null),
                (t.m_spLevel = null),
                (t.closeCallBack = null),
                (t.btnMissRate = 0),
                (t.rewarded = !1),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.start = function() {
                this.btnMissRate = 0;
            }),
            (t.prototype.init = function(e) {
                this.closeCallBack = e;
                var t = s.Core.PlatformCtrl.checkIsVideo(c.LyConcealAdConfig.all_video);
                (this.m_btnVideo.node.getChildByName("video").active = t),
                (this.m_btnVideo.node.getChildByName("text").position = t ? cc.v3(39, 11) : cc.v3(0, 11)),
                (this.rewarded = !1),
                this.getLevelSpriteframe();
            }),
            (t.prototype.getLevelSpriteframe = function() {
                var e = "lvPng/" + p.default.CUR_SELECT_LEVEL + "_0",
                    t = a.OYHCR_BUNDLE_NAMES.LV1;
                p.default.CUR_SELECT_LEVEL > 50 && (t = a.OYHCR_BUNDLE_NAMES.LV2),
                    s.Core.ResLoader.loadImgRes(t, e, this.m_spLevel, this);
            }),
            (t.prototype.getReward = function() {
                (this.rewarded = !0), p.default.entryChellengelevel(p.default.CUR_SELECT_LEVEL), this.onClose();
            }),
            (t.prototype.onClose = function() {
                this.closeCallBack && this.closeCallBack(this.rewarded), (this.node.active = !1);
            }),
            (t.prototype.onClickVideoBtn = function() {
                var e = this;
                s.Core.PlatformCtrl.openConcealAd(
                    c.LyConcealAdConfig.all_video,
                    function(t) {
                        t ? e.getReward() : s.Core.LyUtils.showToast("观看完视频才能获得奖励");
                    },
                    function() {
                        s.Core.LyUtils.showToast("暂无广告");
                    }
                );
            }),
            (t.prototype.onClickCancelBtn = function() {
                if (l.default.CurrMissBtnTimes < l.default.MaxMissBtnTimes) {
                    if (100 * Math.random() < this.btnMissRate)
                        return l.default.CurrMissBtnTimes++, void this.onClickVideoBtn();
                } else l.default.CurrMissBtnTimes = 0;
                this.onClose();
            }),
            i([C(cc.Button)], t.prototype, "m_btnVideo", void 0),
            i([C(cc.Sprite)], t.prototype, "m_spLevel", void 0),
            i([d], t)
        );
    })(cc.Component);
o.oyhcrChanllengePanel = u;