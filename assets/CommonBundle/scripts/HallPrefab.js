var t = require;
var e = module;
var o = exports;
var _r4,
    n =
        (this && this.__extends) ||
        ((_r4 = function r(t, e) {
            return (_r4 =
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
            _r4(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
    s = t("AllGameConfigs"),
    l = t("LoadBundleConfigs"),
    p = t("UIMgr"),
    f = t("MainSettingLayer"),
    d = cc._decorator,
    u = d.ccclass,
    h =
        (d.property,
        (function (t) {
            function e() {
                return (null !== t && t.apply(this, arguments)) || this;
            }
            return (
                n(e, t),
                (e.prototype.start = function () {
                    this.registerBtnEvent();
                }),
                (e.prototype.registerBtnEvent = function () {
                    for (
                        var t = function t(_t) {
                                var o = s.HallConfigs.HALL_CONFIG[_t];
                                e.addButtonListener(o.BTN_PATH, e, function () {
                                    c.Core.AudioManager.playLocalEffect(l.BUNDLE_NAMES.COMMON, "Common/audio/click"),
                                        c.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.click_game),
                                        c.Core.EventManager.emit(s.HallConfigs.EVENT_NAMES.GAME_BEGIN, o);
                                });
                            },
                            e = this,
                            o = 0;
                        o < s.HallConfigs.HALL_CONFIG.length;
                        o++
                    ) {
                        t(o);
                    }
                    this.addButtonListener("setting", this, this.onClickSetting);
                }),
                (e.prototype.onClickSetting = function () {
                    var t = this;
                    c.Core.AudioManager.playLocalEffect(l.BUNDLE_NAMES.COMMON, "Common/audio/click"),
                        c.Core.ResLoader.load(
                            l.BUNDLE_NAMES.COMMON,
                            "GUI/setting/prefab/MainSettingLayer",
                            function (e) {
                                var o = cc.instantiate(e);
                                t.node.addChild(o), o.addComponent(f.default);
                            }
                        );
                }),
                i([u], e)
            );
        })(p.UICtrl));
o.default = h;
