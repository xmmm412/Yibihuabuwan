var e = require;
var t = module;
var o = exports;
var n =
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
Object.defineProperty(o, "__esModule", {value: !0}), (o.wxCustomAd4 = void 0);
var i = e("LyConcealAdConfig"),
    r = e("Core"),
    a = e("wxConstant"),
    s = cc._decorator,
    c = s.ccclass,
    l =
        (s.property,
        (function () {
            function e() {}
            return (
                (e.init = function (e) {
                    var t = this;
                    if ((void 0 === e && (e = null), cc.sys.platform == cc.sys.WECHAT_GAME)) {
                        var o = window.wx.getSystemInfoSync(),
                            n = a.wxConstant.AD_AdUnitId.CUSTOM_3,
                            i = {
                                width: o.screenWidth / 1.2,
                                left: (o.windowWidth - o.screenWidth / 1.2) / 2,
                                top: o.windowHeight - 0.5 * o.windowHeight - 15,
                                fixed: 0
                            };
                        if (this.custom4) this.custom4.show();
                        else {
                            this.custom4 && this.custom4.destroy();
                            var r = window.wx.createCustomAd({adUnitId: n, adIntervals: 10, style: i});
                            r.onLoad(function () {
                                console.log("4原生模板 广告加载成功"), (t.custom4 = r), "function" == typeof e && e(!0);
                            }),
                                r.onClose(function () {}),
                                r.onError(function (t) {
                                    console.log("原生模板CustomAd 广告加载失败：", t), "function" == typeof e && e();
                                });
                        }
                    }
                }),
                (e.showCustomAd = function () {
                    0 != r.Core.PlatformCtrl.getObtainGameControlValue(i.LyConcealAdConfig.ShowCustomAd) &&
                        this.custom4 &&
                        this.custom4
                            .show()
                            .then(function () {})
                            .catch(function (e) {
                                console.log("原生模板 广告显示失败", e);
                            });
                }),
                (e.hideCustomAd = function () {
                    this.custom4 && this.custom4.hide();
                }),
                n([c], e)
            );
        })());
o.wxCustomAd4 = l;
