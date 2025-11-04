var c = require;
var v = module;
var a = exports;
Object.defineProperty(a, "__esModule", {value: !0}), (a.GAME_STATU = void 0);
var e = c("Core"),
    P = c("AllGameConfigs"),
    t = c("gameThiefGameEndLayer"),
    w = null,
    r = null,
    n = null;
a.GAME_STATU = cc.Enum({INIT: "init", HOME: "home", GAME: "game", MAIN: "main"});
var s = (function () {
    function c() {}
    return (
        (c.init = function (v, a, e) {
            (w = v), (r = a), (n = e), (c.SELECT_LV_LAYER = null), (c.GAME_END_LAYER = null);
        }),
        (c.initPushLayer = function (v, a, e) {
            (c.HOME_LAYER = v), (c.GAME_LAYER = a), (c.COMMON_LAYER = e);
        }),
        (c.getManager = function (c) {
            var v = null;
            return (
                c == a.GAME_STATU.HOME ? (v = n) : c == a.GAME_STATU.GAME ? (v = r) : c == a.GAME_STATU.MAIN && (v = w),
                v
            );
        }),
        (c.addSelectLvLayer = function () {
            var v = this;
            c.SELECT_LV_LAYER
                ? (c.SELECT_LV_LAYER.active = !0)
                : e.Core.ResLoader.load(
                      P.FKDXT_BUNDLE_NAMES.SELECTLV,
                      "prefab/selectLvLayer",
                      function (a) {
                          var e = cc.instantiate(a);
                          v.HOME_LAYER.addChild(e), (c.SELECT_LV_LAYER = e);
                      },
                      cc.Prefab
                  );
        }),
        (c.hideSelectLvLayer = function () {
            c.SELECT_LV_LAYER && (c.SELECT_LV_LAYER.active = !1);
        }),
        (c.addGameEndLayer = function (v, a) {
            var w = this;
            c.GAME_END_LAYER
                ? ((c.GAME_END_LAYER.active = !0), c.GAME_END_LAYER.getComponent(t.default).updateUI(v, a))
                : e.Core.ResLoader.load(
                      P.FKDXT_BUNDLE_NAMES.END,
                      "prefab/gameEndLayer",
                      function (e) {
                          var P = cc.instantiate(e);
                          w.GAME_LAYER.addChild(P), P.getComponent(t.default).updateUI(v, a), (c.GAME_END_LAYER = P);
                      },
                      cc.Prefab
                  );
        }),
        (c.createLightEffect = function (c, v) {
            var a = this;
            e.Core.ResLoader.load(
                P.FKDXT_BUNDLE_NAMES.EFFECTS,
                "lightPrefab_" + c,
                function (c) {
                    var e = cc.instantiate(c);
                    a.GAME_LAYER.addChild(e);
                    var P = a.GAME_LAYER.convertToNodeSpaceAR(v);
                    (e.x = P.x),
                        (e.y = P.y),
                        setTimeout(function () {
                            e.removeFromParent();
                        }, 1500);
                },
                cc.Prefab
            );
        }),
        (c.HOME_LAYER = null),
        (c.GAME_LAYER = null),
        (c.COMMON_LAYER = null),
        (c.SELECT_LV_LAYER = null),
        (c.GAME_END_LAYER = null),
        c
    );
})();
a.default = s;
