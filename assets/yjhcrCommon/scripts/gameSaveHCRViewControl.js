var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.GAME_STATU = void 0);
var i = e("AllGameConfigs"),
    a = e("Core"),
    n = e("gameSaveHCREndLayer"),
    c = e("gameSaveHCRSelectLvLayer"),
    r = null,
    s = null,
    l = null;
o.GAME_STATU = cc.Enum({INIT: "init", HOME: "home", GAME: "game", MAIN: "main"});
var d = (function () {
    function e() {}
    return (
        (e.init = function (t, o, i) {
            (r = t), (s = o), (l = i), (e.SELECT_LV_LAYER = null), (e.SETTING_LAYER = null), (e.GAME_END_LAYER = null);
        }),
        (e.initPushLayer = function (t, o, i) {
            (e.HOME_LAYER = t), (e.GAME_LAYER = o), (e.COMMON_LAYER = i);
        }),
        (e.getManager = function (e) {
            var t = null;
            return (
                e == o.GAME_STATU.HOME ? (t = l) : e == o.GAME_STATU.GAME ? (t = s) : e == o.GAME_STATU.MAIN && (t = r),
                t
            );
        }),
        (e.addSelectLvLayer = function () {
            if (e.SELECT_LV_LAYER) {
                var t = e.SELECT_LV_LAYER,
                    o = t.getComponent(c.default);
                (t.active = !0), o.updateUI();
            } else
                a.Core.ResLoader.load(
                    i.YJHCR_BUNDLE_NAMES.SELECTLV,
                    "prefab/gameSaveHCRSelectLvLayer",
                    function (t) {
                        var o = cc.instantiate(t);
                        e.HOME_LAYER.addChild(o);
                        var i = o.getComponent(c.default);
                        (e.SELECT_LV_LAYER = o), i.initUI();
                    },
                    cc.Prefab
                );
        }),
        (e.updateSelectLvLayer = function () {
            e.SELECT_LV_LAYER && e.SELECT_LV_LAYER.active && e.SELECT_LV_LAYER.getComponent(c.default).updateUI();
        }),
        (e.addSettingLayer = function () {
            e.SETTING_LAYER
                ? (e.SETTING_LAYER.active = !0)
                : a.Core.ResLoader.load(
                      i.YJHCR_BUNDLE_NAMES.SETTING,
                      "prefab/gameSaveHCRSettingLayer",
                      function (t) {
                          var o = cc.instantiate(t);
                          e.COMMON_LAYER.addChild(o), (e.SETTING_LAYER = o);
                      },
                      cc.Prefab
                  );
        }),
        (e.addGameEndLayer = function (t) {
            if (e.GAME_END_LAYER) {
                var o = e.GAME_END_LAYER,
                    c = o.getComponent(n.default);
                (o.active = !0), c.init(t);
            } else
                a.Core.ResLoader.load(
                    i.YJHCR_BUNDLE_NAMES.END,
                    "prefab/gameSaveHCREndLayer",
                    function (o) {
                        var i = cc.instantiate(o),
                            a = i.getComponent(n.default);
                        e.GAME_LAYER.addChild(i), (e.GAME_END_LAYER = i), a.init(t);
                    },
                    cc.Prefab
                );
        }),
        (e.HOME_LAYER = null),
        (e.GAME_LAYER = null),
        (e.COMMON_LAYER = null),
        (e.SELECT_LV_LAYER = null),
        (e.SETTING_LAYER = null),
        (e.GAME_END_LAYER = null),
        e
    );
})();
o.default = d;
