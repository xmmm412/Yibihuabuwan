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
Object.defineProperty(o, "__esModule", {value: !0}), (o.wxCustomAd1 = void 0);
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
                    if (cc.sys.platform == cc.sys.WECHAT_GAME) {
                        var o = window.wx.getSystemInfoSync(),
                            n = a.wxConstant.AD_AdUnitId.CUSTOM_1,
                            i = {left: 10, top: o.screenHeight / 2 - 156, fixed: 0};
                        if (this.custom1 && this.isShow) this.custom1.show();
                        else {
                            this.custom1 && this.custom1.destroy();
                            var r = window.wx.createCustomAd({adUnitId: n, adIntervals: 10, style: i});
                            r.onLoad(function () {
                                console.log("代码执行了1"),
                                    console.log("1原生模板 广告加载成功"),
                                    (t.custom1 = r),
                                    t.isShow && t.showCustomAd();
                            }),
                                r.onClose(function () {}),
                                r.onError(function (t) {
                                    console.log("1原生模板CustomAd 广告加载失败：", t), "function" == typeof e && e(!1);
                                });
                        }
                    }
                }),
                (e.showCustomAd = function () {
                    0 != r.Core.PlatformCtrl.getObtainGameControlValue(i.LyConcealAdConfig.ShowCustomAd) &&
                        (console.log("wxCustomAd1 showCustomAd"),
                        (this.isShow = !0),
                        this.custom1
                            ? this.custom1
                                  .show()
                                  .then(function () {})
                                  .catch(function (e) {
                                      console.log("1原生模板 广告显示失败", e);
                                  })
                            : this.init());
                }),
                (e.hideCustomAd = function () {
                    console.log("wxCustomAd1 hideCustomAd"), (this.isShow = !1), this.custom1 && this.custom1.hide();
                }),
                (e.isShow = !0),
                n([c], e)
            );
        })());
o.wxCustomAd1 = l;
