var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.OppoUtils = void 0);
var n = e("LyConcealAdConfig"),
    i = e("Core"),
    r = e("LoadBundleConfigs"),
    a = e("OppoModule"),
    s = e("oppoIntersAd"),
    c = (function () {
        function e() {}
        return (
            (e.registerAutoDownload = function () {
                var e = this;
                if (!this._isRegisterAudoDownload) {
                    this._isRegisterAudoDownload = !0;
                    var t = i.Core.PlatformCtrl.getObtainGameControlValue(n.LyConcealAdConfig.aotu_dmtime);
                    this.BegingDomload(t),
                        i.Core.PlatformCtrl.getObtainGameControlValue(n.LyConcealAdConfig.native_domload) > 0 &&
                            cc.game.on(cc.game.EVENT_GAME_INITED, function () {
                                cc.game.on(cc.game.EVENT_HIDE, e.onHide.bind(e)),
                                    cc.game.on(cc.game.EVENT_SHOW, e.onShow.bind(e));
                            });
                }
            }),
            (e.BegingDomload = function (e) {
                var t = this;
                console.log(e, "广告请求延时时间~~~~");
                var o = i.Core.PlatformCtrl.getObtainGameControlValue(n.LyConcealAdConfig.download_pro);
                e > 0 &&
                    (this._aotudm_tims = setTimeout(function () {
                        if (a.OppoModule.getNativeAdMsg()) {
                            var n = Math.floor(100 * Math.random()),
                                i = 0 != n && n <= o;
                            console.log("随机的概率数==", n, "设定的概率数", o),
                                i && a.OppoModule.reportAllNativeAd(),
                                t.Stoptimeout(),
                                t.BegingDomload(i ? e : 10);
                        } else console.log("当前没有加载好的原生广告"), a.OppoModule.checkLoadNativeAd(), t.Stoptimeout(), t.BegingDomload(10);
                    }, 1e3 * e));
            }),
            (e.Stoptimeout = function () {
                this._aotudm_tims && (clearTimeout(this._aotudm_tims), (this._aotudm_tims = null));
            }),
            (e.onHide = function () {
                console.log("oppo onHide_____________________"),
                    !a.OppoModule.isClickedHide && a.OppoModule.reportAllNativeAd();
            }),
            (e.onShow = function () {
                console.log("oppo onShow"), (a.OppoModule.isClickedHide = !1);
            }),
            (e.getDelayTime = function () {
                var e = i.Core.PlatformCtrl.obtainGameControlConf(n.LyConcealAdConfig.dealy_times).split("+"),
                    t = parseInt(e[0]),
                    o = parseInt(e[1]),
                    r = Math.random() * (o - t) + t;
                return 0 == r ? Math.random() : r;
            }),
            (e.loadInterAdPrefab = function (e, t) {
                i.Core.ResLoader.load(
                    r.BUNDLE_NAMES.COMMON,
                    "3rd/oppo/prefab/oppoIntersAd",
                    function (o) {
                        var n = cc.instantiate(o);
                        cc.director.getScene().children[0].addChild(n), n.getComponent(s.default).init(e, t);
                    },
                    cc.Prefab
                );
            }),
            (e._aotudm_tims = null),
            (e._isRegisterAudoDownload = !1),
            e
        );
    })();
o.OppoUtils = c;
