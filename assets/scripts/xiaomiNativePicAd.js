var e = require;
var t = module;
var o = exports;
var _n27,
    i =
        (this && this.__extends) ||
        ((_n27 = function n(e, t) {
            return (_n27 =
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
            _n27(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                r = arguments.length,
                a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("LyConcealAdConfig"),
    s = e("PlaformConfig"),
    c = e("Core"),
    l = e("xiaomiModule"),
    u = cc._decorator,
    f = u.ccclass,
    d = u.property,
    p = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.clickNode = null),
                (t.adSprite = null),
                (t.iconSprite = null),
                (t.titleLabel = null),
                (t.descLabel = null),
                (t.clickBtnTextLabel = null),
                (t._adid = ""),
                (t._isinit = !1),
                (t._openAdCallback = null),
                (t._closeAdCallback = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {}),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                (this.clickNode.opacity = 255), this.updateUI();
            }),
            (t.prototype.onDisable = function () {
                l.xiaomiModule.destoryNativeAd(1),
                    l.xiaomiModule.loadNativeAd(),
                    (this._openAdCallback = null),
                    (this._closeAdCallback = null);
            }),
            (t.prototype.init = function (e, t) {
                (this._openAdCallback = e), (this._closeAdCallback = t);
            }),
            (t.prototype.updateUI = function (e) {
                void 0 === e && (e = !1);
                var t = this,
                    o = c.Core.PlatformCtrl.getPlatformType() == s.PLATFORM.MiQuickGame;
                (this._isinit = !1),
                    o
                        ? (l.xiaomiModule.getNativeData(1),
                          l.xiaomiModule.loadNativeAd(function (o) {
                              t.DrawUIAd(o, t, e);
                          }))
                        : this.node.removeFromParent();
            }),
            (t.prototype.DrawUIAd = function (e, t, o) {
                if (e) {
                    "function" == typeof this._openAdCallback && this._openAdCallback(!0),
                        (t.clickNode.active = !0),
                        (t.clickNode.opacity = 255);
                    var n = e[0],
                        i = n.adId,
                        r = n.imgUrlList[0],
                        a = n.title,
                        s = n.desc,
                        u = n.clickBtnTxt;
                    (t.titleLabel.string = a),
                        (t.descLabel.string = s),
                        (t.clickBtnTextLabel.string = u),
                        (t._adid = i);
                    var f = n.icon;
                    c.Core.LyUtils.loadPngPic(f, function (e) {
                        console.log(e), (t.iconSprite.spriteFrame = e);
                    }),
                        c.Core.LyUtils.loadPic(r, function (e) {
                            (t.adSprite.spriteFrame = e), (t._isinit = !0);
                        }),
                        l.xiaomiModule.reportAdShow(1, i);
                } else
                    o
                        ? "function" == typeof this._closeAdCallback && this._closeAdCallback(!0)
                        : "function" == typeof this._openAdCallback && this._openAdCallback(!1),
                        t.node.removeFromParent();
            }),
            (t.prototype.onClickNode = function () {
                console.log("this._adid = ", this._adid),
                    this._isinit
                        ? (l.xiaomiModule.reportAdClick(1, this._adid), this.updateUI(!0))
                        : ("function" == typeof this._closeAdCallback && this._closeAdCallback(!0),
                          this.node.removeFromParent());
            }),
            (t.prototype.onClickExit = function () {
                var e = c.Core.PlatformCtrl.getObtainGameControlValue(a.LyConcealAdConfig.is_misstouch),
                    t = !1,
                    o = Math.floor(100 * Math.random());
                0 != o && o <= e && (t = !0),
                    this._isinit && t
                        ? (l.xiaomiModule.reportAdClick(1, this._adid), this.updateUI(!0))
                        : ("function" == typeof this._closeAdCallback && this._closeAdCallback(!0),
                          this.node.removeFromParent());
            }),
            r([d(cc.Node)], t.prototype, "clickNode", void 0),
            r([d(cc.Sprite)], t.prototype, "adSprite", void 0),
            r([d(cc.Sprite)], t.prototype, "iconSprite", void 0),
            r([d(cc.Label)], t.prototype, "titleLabel", void 0),
            r([d(cc.Label)], t.prototype, "descLabel", void 0),
            r([d(cc.Label)], t.prototype, "clickBtnTextLabel", void 0),
            r([f], t)
        );
    })(cc.Component);
o.default = p;
