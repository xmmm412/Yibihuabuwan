var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.PlatformMiniCtrl = void 0);
var n = e("LoadBundleConfigs"),
    i = e("LyConcealAdConfig"),
    r = e("PlaformConfig"),
    a = e("Core"),
    s = e("PlatformCtrl"),
    c = (function () {
        function e() {}
        return (
            (e.init = function (e) {
                (this.platform = e), e && e.init && e.init();
            }),
            (e.getGameAdConfig = function (e, t) {
                if (cc.sys.isBrowser) e && e(null);
                else {
                    if (!this.platform || !this.platform.getAdConfig)
                        return t && t(null), void console.log("getGameAdConfig 没有找到 getAdConfig 方法");
                    var o = this.platform.getAdConfig(),
                        n = {pacName: o.PACNAME, version: o.VERSION, isNewVersion: 1},
                        i = JSON.stringify(n);
                    a.Core.UtilNet.createHttp.post(
                        "https://gway.leyungame.com/game/ad_game/get_ad_space_config",
                        i,
                        function (o) {
                            if (o.data) {
                                for (var n = o.data.adControl, i = {}, r = 0; r < n.length; r++) {
                                    var a = n[r];
                                    i[a.code] = a;
                                }
                                e && e(i);
                            } else o.http_status, t && t(null);
                        }
                    );
                }
            }),
            (e.registerAutoDownload = function () {
                var e = this;
                if (!this._isRegisterAudoDownload) {
                    this._isRegisterAudoDownload = !0;
                    var t = s.PlatformCtrl.getObtainGameControlValue(i.LyConcealAdConfig.aotu_dmtime);
                    this.BegingDomload(t),
                        cc.game.on(cc.game.EVENT_GAME_INITED, function () {
                            cc.game.on(cc.game.EVENT_HIDE, e.onHide.bind(e)),
                                cc.game.on(cc.game.EVENT_SHOW, e.onShow.bind(e));
                        });
                }
            }),
            (e.BegingDomload = function (t) {
                var o = this;
                console.log(t, "广告请求延时时间~~~~");
                var n = s.PlatformCtrl.getObtainGameControlValue(i.LyConcealAdConfig.download_pro);
                t > 0 &&
                    (this._aotudm_tims = setTimeout(function () {
                        if (e.isEmptyObj()) {
                            var i = Math.floor(100 * Math.random()),
                                r = 0 != i && i <= n;
                            console.log("随机的概率数==", i, "设定的概率数", n),
                                r && o.DowmLoadNative(!0, !0),
                                o.Stoptimeout(),
                                o.BegingDomload(r ? t : 10);
                        } else console.log("当前没有加载好的原生广告"), o.InitNactiveAd(), o.Stoptimeout(), o.BegingDomload(10);
                    }, 1e3 * t));
            }),
            (e.InitNactiveAd = function () {
                this.platform && this.platform.InitNactiveAd && this.platform.InitNactiveAd(null);
            }),
            (e.isEmptyObj = function () {
                var e = !1;
                return this.platform && this.platform.isEmptyObj && (e = this.platform.isEmptyObj()), e;
            }),
            (e.DowmLoadNative = function (e, t) {
                void 0 === e && (e = !1),
                    void 0 === t && (t = !1),
                    this.platform && this.platform.DowmLoadNative && this.platform.DowmLoadNative(e, t);
            }),
            (e.onShow = function () {
                e.setClickd(!1);
            }),
            (e.setClickd = function (e) {
                this.platform && this.platform.setClickd && this.platform.setClickd(e);
            }),
            (e.Stoptimeout = function () {
                this._aotudm_tims && (clearTimeout(this._aotudm_tims), (this._aotudm_tims = null));
            }),
            (e.enterGameShowNativeAd = function () {
                var e = 1 == s.PlatformCtrl.getObtainGameControlValue(i.LyConcealAdConfig.enter_show_native);
                console,
                    e && (console.log("...............................enterGameShowNativeAd"), this.DowmLoadNative());
            }),
            (e.onHide = function () {
                console.log("onHide_____________________"),
                    s.PlatformCtrl.getObtainGameControlValue(i.LyConcealAdConfig.native_domload) > 0 &&
                        e.DowmLoadNative();
            }),
            (e.showUserProLayer = function () {
                a.Core.ResLoader.load(n.BUNDLE_NAMES.COMMON, "GUI/protocol/prefab/userProShowLayer", function (e) {
                    var t = cc.instantiate(e);
                    cc.find("Canvas").parent.addChild(t), (t.zIndex = 502);
                });
            }),
            (e.showPrivateProLayer = function () {
                a.Core.ResLoader.load(n.BUNDLE_NAMES.COMMON, "GUI/protocol/prefab/privateShowLayer", function (e) {
                    var t = cc.instantiate(e);
                    cc.find("Canvas").parent.addChild(t), (t.zIndex = 501);
                });
            }),
            (e.platform = null),
            (e.platformType = r.PLATFORM.UnKnown),
            (e._aotudm_tims = null),
            (e._isRegisterAudoDownload = !1),
            e
        );
    })();
o.PlatformMiniCtrl = c;
