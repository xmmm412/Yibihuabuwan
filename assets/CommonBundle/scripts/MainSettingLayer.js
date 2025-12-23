var t = require;
var e = module;
var o = exports;
var _r6,
    n =
        (this && this.__extends) ||
        ((_r6 = function r(t, e) {
            return (_r6 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (t, e) {
                        t.__proto__ = e;
                    }) ||
                function (t, e) {
                    for (var o in e) {
                        Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                    }
                })(t, e);
        }),
        function (t, e) {
            function o() {
                this.constructor = t;
            }
            _r6(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (t, e, o, r) {
            var n,
                i = arguments.length,
                a = i < 3 ? e : null === r ? (r = Object.getOwnPropertyDescriptor(e, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(t, e, o, r);
            else
                for (var c = t.length - 1; c >= 0; c--) {
                    (n = t[c]) && (a = (i < 3 ? n(a) : i > 3 ? n(e, o, a) : n(e, o)) || a);
                }
            return i > 3 && a && Object.defineProperty(e, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = t("LyConcealAdConfig"),
    c = t("Core"),
    s = t("LoadBundleConfigs"),
    l = t("UIMgr"),
    p = cc._decorator,
    f = p.ccclass,
    d =
        (p.property,
        (function (t) {
            function e() {
                var e = (null !== t && t.apply(this, arguments)) || this;
                return (e._musicSwitchNode = null), (e._effectSwitchNode = null), (e.SHOW_JUMP_LV = !1), e;
            }
            return (
                n(e, t),
                (e.prototype.onLoad = function () {
                    t.prototype.onLoad.call(this),
                        (this.view["layer/xyLayout"].active = !this.SHOW_JUMP_LV),
                        (this.view["layer/jLNode"].active = this.SHOW_JUMP_LV);
                }),
                (e.prototype.start = function () {
                    (this._musicSwitchNode = this.view["layer/music/switch"]),
                        (this._effectSwitchNode = this.view["layer/effect/switch"]),
                        this.registerBtnEvent();
                    var t = c.Core.AudioManager.musicVolume > 0,
                        e = c.Core.AudioManager.effectVolume > 0;
                    this.setSwitchUI(this._musicSwitchNode, t), this.setSwitchUI(this._effectSwitchNode, e);
                }),
                (e.prototype.onEnable = function () {
                    // c.Core.PlatformCtrl.openBanner(),
                        c.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.enter_main_setting);
                }),
                (e.prototype.onDisable = function () {
                    // c.Core.PlatformCtrl.closeBanner();
                }),
                (e.prototype.registerBtnEvent = function () {
                    this.addButtonListener("layer/btnExit", this, this.onClickExit),
                        this.addButtonListener("layer/music", this, this.onClickMusic),
                        this.addButtonListener("layer/effect", this, this.onClickEffect),
                        this.addButtonListener("layer/layout/yhxy", this, this.onClickYhxy),
                        this.addButtonListener("layer/layout/ysxy", this, this.onClickYsxy),
                        this.addButtonListener("layer/jLNode/jumpLvButton", this, this.onClickJumpLv);
                }),
                (e.prototype.setSwitchUI = function (t, e) {
                    var o = e ? 38 : -38;
                    t.x = o;
                }),
                (e.prototype.onClickExit = function () {
                    c.Core.AudioManager.playLocalEffect(s.BUNDLE_NAMES.COMMON, "Common/audio/click"),
                        this.node.removeFromParent();
                }),
                (e.prototype.onClickMusic = function () {
                    c.Core.AudioManager.playLocalEffect(s.BUNDLE_NAMES.COMMON, "Common/audio/click");
                    var t = c.Core.AudioManager.musicVolume > 0,
                        e = t ? 0 : 1;
                    c.Core.AudioManager.setMusicVolume(e), (t = !t), this.setSwitchUI(this._musicSwitchNode, t);
                }),
                (e.prototype.onClickEffect = function () {
                    c.Core.AudioManager.playLocalEffect(s.BUNDLE_NAMES.COMMON, "Common/audio/click");
                    var t = c.Core.AudioManager.effectVolume > 0,
                        e = t ? 0 : 1;
                    c.Core.AudioManager.setEffectVolume(e), (t = !t), this.setSwitchUI(this._effectSwitchNode, t);
                }),
                (e.prototype.onClickYsxy = function () {
                    c.Core.AudioManager.playLocalEffect(s.BUNDLE_NAMES.COMMON, "Common/audio/click");
                }),
                (e.prototype.onClickYhxy = function () {
                    c.Core.AudioManager.playLocalEffect(s.BUNDLE_NAMES.COMMON, "Common/audio/click");
                }),
                (e.prototype.onClickJumpLv = function () {
                    for (var t = this.view["layer/jLNode/ToggleContainer"], e = 0, o = 0; o < t.childrenCount; o++) {
                        if (t.children[o].getComponent(cc.Toggle).isChecked) {
                            e = o;
                            break;
                        }
                    }
                    var r = this.view["layer/jLNode/EditBox"].getComponent(cc.EditBox),
                        n = Number(r.string);
                    if ("number" != typeof n || n <= 0) c.Core.LyUtils.showToast("当前填写的关卡不合法");
                    else {
                        switch (((n = n > 100 ? 100 : n), e)) {
                            case 0:
                                var i = {curLevel: n, curShowLevel: n};
                                cc.sys.localStorage.setItem("oyhcr_PLAYER_INFO", JSON.stringify(i));
                                break;
                            case 1:
                                c.Core.LyCommonUtils.SaveLocalStorage("kljjw_level", n);
                                break;
                            case 2:
                                c.Core.LyCommonUtils.SaveLocalStorage("jxdnConfig.G_Label_Num", n);
                                break;
                            case 3:
                                c.Core.LyCommonUtils.SaveLocalStorage("nowLvLocalStr", n);
                                break;
                            case 4:
                                for (o = 1; o < 100; o++) {
                                    var a = "aqqq_" + (1e4 + o);
                                    c.Core.LyCommonUtils.SaveLocalStorage(a, 0);
                                }
                                for (o = 1; o <= n; o++) {
                                    (a = "aqqq_" + (1e4 + o)), c.Core.LyCommonUtils.SaveLocalStorage(a, 3);
                                }
                                c.Core.LyCommonUtils.SaveLocalStorage("aqqq_" + (1e4 + n + 1), 4);
                                break;
                            case 5:
                                c.Core.LyCommonUtils.SaveLocalStorage("yjhcr_nowLvLocalStr", n);
                        }
                        c.Core.LyUtils.showToast("跳关成功");
                    }
                }),
                i([f], e)
            );
        })(l.UICtrl));
o.default = d;
