var t = require;
var e = module;
var o = exports;
var _r5,
    n =
        (this && this.__extends) ||
        ((_r5 = function r(t, e) {
            return (_r5 =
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
            _r5(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
    s = t("EventManager"),
    l = t("ResLoaderMgr"),
    p = t("AllGameConfigs"),
    f = t("LoadBundleConfigs"),
    d = t("UIMgr"),
    u = t("GameLoadPrefab"),
    h = cc._decorator,
    m = h.ccclass,
    _ =
        (h.property,
        (function (t) {
            function e() {
                var e = (null !== t && t.apply(this, arguments)) || this;
                return (e._hall = null), (e._game = null), e;
            }
            return (
                n(e, t),
                (e.prototype.onLoad = function () {}),
                (e.prototype.start = function () {
                    this.showHall(), c.Core.AudioManager.playLocalMusic(f.BUNDLE_NAMES.COMMON, "Common/audio/hallBGM");
                }),
                (e.prototype.onEnable = function () {
                    s.default.on(p.HallConfigs.EVENT_NAMES.GAME_BEGIN, this.enterLoadGame, this),
                        // c.Core.PlatformCtrl.closeBanner(),
                        c.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.enter_main);
                }),
                (e.prototype.onDisable = function () {
                    s.default.off(p.HallConfigs.EVENT_NAMES.GAME_BEGIN, this.enterLoadGame, this);
                }),
                (e.prototype.enterLoadGame = function (t) {
                    this.showGameLoad(t);
                }),
                (e.prototype.showHall = function () {
                    var t = this;
                    this._game && (this._game.active = !1),
                        this._hall
                            ? (this._hall.active = !0)
                            : l.ResLoader.load(
                                  f.BUNDLE_NAMES.COMMON,
                                  "GUI/hall/prefab/HallPrefab",
                                  function (e) {
                                      var o = cc.instantiate(e);
                                      t.node.addChild(o), (t._hall = o);
                                  },
                                  cc.Prefab
                              );
                }),
                (e.prototype.showGameLoad = function (t) {
                    var e = this;
                    this._hall && (this._hall.active = !1),
                        this._game
                            ? ((this._game.active = !0), this._game.getComponent(u.default).init(t))
                            : l.ResLoader.load(
                                  f.BUNDLE_NAMES.COMMON,
                                  "GUI/hall/prefab/GameLoadPrefab",
                                  function (o) {
                                      var r = cc.instantiate(o);
                                      e.node.addChild(r), (e._game = r), r.getComponent(u.default).init(t);
                                  },
                                  cc.Prefab
                              );
                }),
                i([m], e)
            );
        })(d.UICtrl));
o.default = _;
