var c = require;
var v = module;
var a = exports;
var _e4,
    P =
        (this && this.__extends) ||
        ((_e4 = function e(c, v) {
            return (_e4 =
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
            _e4(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
    n = c("AllGameConfigs"),
    s = c("gameThiefGameData"),
    o = c("gameThiefGameUtils"),
    p = c("gameThiefViewControl"),
    d = cc._decorator,
    g = d.ccclass,
    m = d.property,
    i = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (v.hLayer = null), (v.hSettingPanel = null), (v.hLvLabel = null), v;
        }
        return (
            P(v, c),
            (v.prototype.onLoad = function () {
                s.default.getNowLv(), this.preloadLvPng(s.default.NOW_LV);
            }),
            (v.prototype.start = function () {
                cc.director.getPhysicsManager().enabled = !0;
            }),
            (v.prototype.onEnable = function () {
                this.updateLvLabel();
            }),
            (v.prototype.updateLvLabel = function () {
                this.hLvLabel.string = s.default.NOW_LV + "";
            }),
            (v.prototype.preloadLvPng = function (c) {
                var v = "https://oss.leyungame.com/proj_smallgame/game_pro70YiBiHuaBuWan/GameRes/fkdxt/" + c + "_0.jpg";
                cc.assetManager.loadRemote(v, function () {});
            }),
            (v.prototype.onClickBegin = function () {
                o.default.openEffect("click"), r.Core.PlatformCtrl.openConcealAd(w.LyConcealAdConfig.click_begin_fkdxt);
                var c = p.default.getManager(p.GAME_STATU.MAIN);
                (this.hSettingPanel.active = !1), c.setGameStatu(p.GAME_STATU.GAME, s.default.NOW_LV);
            }),
            (v.prototype.onClickSetting = function () {
                o.default.openEffect("click"), (this.hSettingPanel.active = !this.hSettingPanel.active);
            }),
            (v.prototype.onClickSelectLvLayer = function () {
                o.default.openEffect("click"),
                    r.Core.PlatformCtrl.openConcealAd(w.LyConcealAdConfig.enter_selLv_fkdxt),
                    p.default.addSelectLvLayer();
            }),
            (v.prototype.onClickExit = function () {
                o.default.openEffect("click"),
                    (cc.director.getPhysicsManager().enabled = !1),
                    n.AllGameConfigs.toHomeScene(n.ALL_GAME_NAME.fkdxt);
            }),
            t([m(cc.Node)], v.prototype, "hLayer", void 0),
            t([m(cc.Node)], v.prototype, "hSettingPanel", void 0),
            t([m(cc.Label)], v.prototype, "hLvLabel", void 0),
            t([g], v)
        );
    })(cc.Component);
a.default = i;
