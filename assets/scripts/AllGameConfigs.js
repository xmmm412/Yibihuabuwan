var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}),
    (o.LoadGameBundleConfigs =
        o.HallConfigs =
        o.AllGameConfigs =
        o.ALL_GAME_NAME =
        o.AQQQ_BUNDLE_NAMES =
        o.YJHCR_BUNDLE_NAMES =
        o.FKDXT_BUNDLE_NAMES =
        o.JXDN_BUNDLE_NAMES =
        o.KLJJW_BUNDLE_NAMES =
        o.OYHCR_BUNDLE_NAMES =
            void 0);
var n,
    i,
    r,
    a,
    s,
    c,
    l,
    u = e("Core"),
    f = e("LoadBundleConfigs");
(function (e) {
    (e.COMMON = "oyhcrCommon"),
        (e.EFFECTS = "oyhcrEffects"),
        (e.HOME = "oyhcrHome"),
        (e.GAME = "oyhcrGame"),
        (e.GUIDE = "oyhcrGuide"),
        (e.LEVELMAP = "oyhcrLevelMap"),
        (e.RESULT = "oyhcrResult"),
        (e.SETTING = "oyhcrSetting"),
        (e.TIPS = "oyhcrTips"),
        (e.LV1 = "oyhcrlevelRes1"),
        (e.LV2 = "oyhcrlevelRes2");
})((n = o.OYHCR_BUNDLE_NAMES || (o.OYHCR_BUNDLE_NAMES = {}))),
    (function (e) {
        (e.COMMON = "kljjwCommon"),
            (e.EFFECTS = "kljjwEffect"),
            (e.ANIM = "kljjwAnim"),
            (e.GAME = "kljjwGame"),
            (e.END = "kljjwGameEnd"),
            (e.PAUSE = "kljjwPause"),
            (e.SKIN = "kljjwSkin"),
            (e.MAP = "kljjwMaps");
    })((i = o.KLJJW_BUNDLE_NAMES || (o.KLJJW_BUNDLE_NAMES = {}))),
    (function (e) {
        (e.COMMON = "jxdnCommon"),
            (e.EFFECTS = "jxdnEffects"),
            (e.MAIN = "jxdnMain"),
            (e.SKIN_1 = "jxdnSkin_1"),
            (e.SKIN_2 = "jxdnSkin_2"),
            (e.SKIN_3 = "jxdnSkin_3"),
            (e.SKIN_4 = "jxdnSkin_4"),
            (e.SKIN_5 = "jxdnSkin_5"),
            (e.SKIN_6 = "jxdnSkin_6"),
            (e.TITLE = "jxdnTitle");
    })((r = o.JXDN_BUNDLE_NAMES || (o.JXDN_BUNDLE_NAMES = {}))),
    (function (e) {
        (e.COMMON = "fkdxtCommon"),
            (e.EFFECTS = "fkdxtEffects"),
            (e.END = "fkdxtEnd"),
            (e.HOME = "fkdxtHome"),
            (e.PLAY = "fkdxtPlaying"),
            (e.SELECTLV = "fkdxtSelectLv"),
            (e.MAP = "fkdxtMaps"),
            (e.FIRSTPNG = "fkdxtFirstPng"),
            (e.CENTERPNG = "fkdxtCenterPng"),
            (e.LASTPNG = "fkdxtLastPng");
    })((a = o.FKDXT_BUNDLE_NAMES || (o.FKDXT_BUNDLE_NAMES = {}))),
    (function (e) {
        (e.COMMON = "yjhcrCommon"),
            (e.MAP = "yjhcrMap"),
            (e.HOME = "yjhcrHome"),
            (e.PLAYING = "yjhcrPlaying"),
            (e.SELECTLV = "yjhcrSelectlv"),
            (e.END = "yjhcrEnd"),
            (e.SETTING = "yjhcrSetting");
    })((s = o.YJHCR_BUNDLE_NAMES || (o.YJHCR_BUNDLE_NAMES = {}))),
    (function (e) {
        (e.COMMON = "gameAqqqCommon"),
            (e.EFFECTS = "gameAqqqEffect"),
            (e.MAIN = "gameAqqqHome"),
            (e.GAME = "gameAqqqGame"),
            (e.END = "gameAqqqEnd"),
            (e.SKIN = "gameAqqqSkin"),
            (e.MAP = "gameAqqqMap");
    })((c = o.AQQQ_BUNDLE_NAMES || (o.AQQQ_BUNDLE_NAMES = {}))),
    (function (e) {
        (e.oyhcr = "oyhcr"),
            (e.kljjw = "kljjw"),
            (e.jxdn = "jxdn"),
            (e.fkdxt = "fkdxt"),
            (e.aqqq = "aqqq"),
            (e.yjhcr = "yjhcr");
    })((l = o.ALL_GAME_NAME || (o.ALL_GAME_NAME = {})));
var d = (function () {
    function e() {}
    return (
        (e.getGameLoadConfigs = function (t) {
            var o = e[t];
            return o || console.error("没有找到对应的游戏配置信息"), o;
        }),
        (e.toHomeScene = function (e) {
            var t = this;
            cc.director.loadScene("hallScene", function () {
                var o = null;
                switch (e) {
                    case l.oyhcr:
                        o = t.getEnumElem(n);
                        break;
                    case l.aqqq:
                        o = t.getEnumElem(c);
                        break;
                    case l.fkdxt:
                        o = t.getEnumElem(a);
                        break;
                    case l.jxdn:
                        break;
                    case l.kljjw:
                        o = t.getEnumElem(i);
                        break;
                    case l.yjhcr:
                        o = t.getEnumElem(s);
                }
                o && u.Core.ResLoader.releaseMoreBundles(o);
            });
        }),
        (e.getEnumElem = function (e) {
            var t = [];
            for (var o in e) {
                if (Object.prototype.hasOwnProperty.call(e, o)) {
                    var n = e[o];
                    t[t.length] = n;
                }
            }
            return t;
        }),
        (e.oyhcr = {
            BEGIN_SCENE: {BUNDLE: n.HOME, PATH: "oyhcrHomeScene", TYPE: f.LOAD_TYPE.SCENE},
            BEGIN_BUNDLES: [n.COMMON, n.EFFECTS, n.HOME, n.GUIDE, n.GAME, n.LEVELMAP, n.LV1],
            BEGIN_DIR: [
                {BUNDLE: n.COMMON, PATH: "audio", TYPE: f.LOAD_TYPE.DIR},
                {BUNDLE: n.HOME, PATH: "prefab", TYPE: f.LOAD_TYPE.DIR}
            ],
            BEGIN_FILLS: [],
            PRELOAD_FILLS: [
                {BUNDLE: n.TIPS, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: n.GAME, PATH: "oyhcrGameScene", TYPE: f.LOAD_TYPE.SCENE},
                {BUNDLE: n.LV2, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: n.RESULT, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: n.SETTING, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE}
            ]
        }),
        (e.kljjw = {
            BEGIN_SCENE: {BUNDLE: i.GAME, PATH: "kljjwMainScene", TYPE: f.LOAD_TYPE.SCENE},
            BEGIN_BUNDLES: [i.COMMON, i.EFFECTS, i.ANIM, i.GAME, i.MAP],
            BEGIN_DIR: [],
            BEGIN_FILLS: [],
            PRELOAD_FILLS: [
                {BUNDLE: i.EFFECTS, PATH: "man", TYPE: f.LOAD_TYPE.DIR},
                {BUNDLE: i.COMMON, PATH: "audio", TYPE: f.LOAD_TYPE.DIR},
                {BUNDLE: i.END, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: i.PAUSE, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: i.SKIN, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: i.EFFECTS, PATH: "", TYPE: f.LOAD_TYPE.DIR},
                {BUNDLE: i.MAP, PATH: "", TYPE: f.LOAD_TYPE.DIR}
            ]
        }),
        (e.jxdn = {
            BEGIN_SCENE: {BUNDLE: r.MAIN, PATH: "jxdnGame", TYPE: f.LOAD_TYPE.SCENE},
            BEGIN_BUNDLES: [
                r.COMMON,
                r.EFFECTS,
                r.SKIN_1,
                r.SKIN_2,
                r.SKIN_3,
                r.SKIN_4,
                r.SKIN_5,
                r.SKIN_6,
                r.TITLE,
                r.MAIN
            ],
            BEGIN_DIR: [{BUNDLE: r.COMMON, PATH: "audio", TYPE: f.LOAD_TYPE.DIR}],
            BEGIN_FILLS: [],
            PRELOAD_FILLS: []
        }),
        (e.fkdxt = {
            BEGIN_SCENE: {BUNDLE: a.HOME, PATH: "gameThiedMainScene", TYPE: f.LOAD_TYPE.SCENE},
            BEGIN_BUNDLES: [a.COMMON, a.EFFECTS, a.HOME, a.PLAY, a.MAP],
            BEGIN_DIR: [{BUNDLE: a.COMMON, PATH: "audio", TYPE: f.LOAD_TYPE.DIR}],
            BEGIN_FILLS: [],
            PRELOAD_FILLS: [
                {BUNDLE: a.FIRSTPNG, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: a.CENTERPNG, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: a.LASTPNG, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: a.SELECTLV, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: a.END, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE}
            ]
        }),
        (e.yjhcr = {
            BEGIN_SCENE: {BUNDLE: s.HOME, PATH: "gameSaveHCRGameScene", TYPE: f.LOAD_TYPE.SCENE},
            BEGIN_BUNDLES: [s.COMMON, s.HOME, s.PLAYING, s.MAP, s.SELECTLV, s.SETTING],
            BEGIN_DIR: [{BUNDLE: s.COMMON, PATH: "audio", TYPE: f.LOAD_TYPE.DIR}],
            BEGIN_FILLS: [],
            PRELOAD_FILLS: [{BUNDLE: s.END, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE}]
        }),
        (e.aqqq = {
            BEGIN_SCENE: {BUNDLE: c.MAIN, PATH: "aqqqMain", TYPE: f.LOAD_TYPE.SCENE},
            BEGIN_BUNDLES: [c.COMMON, c.EFFECTS, c.MAIN, c.GAME],
            BEGIN_DIR: [{BUNDLE: c.COMMON, PATH: "audio", TYPE: f.LOAD_TYPE.DIR}],
            BEGIN_FILLS: [],
            PRELOAD_FILLS: [
                {BUNDLE: c.MAP, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: c.GAME, PATH: "aqqqGame", TYPE: f.LOAD_TYPE.SCENE},
                {BUNDLE: c.SKIN, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
                {BUNDLE: c.END, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE}
            ]
        }),
        (e.LOAD_RATE = {Data: 10, Bundle: 20, DIR: 30, FILLS: 18, Scene: 20, BEGIN: 2}),
        e
    );
})();
o.AllGameConfigs = d;
var p = (function () {
    function e() {}
    return (
        (e.HALL_CONFIG = [
            {NAME: l.oyhcr, BTN_PATH: "btns/oyhcrButton"},
            {NAME: l.kljjw, BTN_PATH: "btns/kljjwButton"},
            {NAME: l.jxdn, BTN_PATH: "btns/jxdnButton"},
            {NAME: l.fkdxt, BTN_PATH: "btns/fkdxtButton"},
            {NAME: l.aqqq, BTN_PATH: "btns/aqqqButton"},
            {NAME: l.yjhcr, BTN_PATH: "btns/yjhcrButton"}
        ]),
        (e.EVENT_NAMES = {GAME_BEGIN: "gameBegin"}),
        e
    );
})();
o.HallConfigs = p;
var h = (function () {
    function e() {}
    return (
        (e.SCHEDULE_TIME = 0.005),
        (e.SCHEDULE_COUNT = 1),
        (e.BEGIN_BUNDLE = c.MAIN),
        (e.BEGIN_SCENE = "aqqqMain"),
        (e.BEGIN_BUNDLES = ["CommonBundle", c.COMMON, c.EFFECTS, c.MAIN, c.GAME, c.MAP]),
        (e.BEGIN_DIR = []),
        (e.BEGIN_FILLS = [{BUNDLE: c.GAME, PATH: "aqqqGame", TYPE: f.LOAD_TYPE.SCENE}]),
        (e.PRELOAD_FILLS = [
            {BUNDLE: c.SKIN, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE},
            {BUNDLE: c.END, PATH: "", TYPE: f.LOAD_TYPE.BUNDLE}
        ]),
        (e.LOAD_RATE = {Data: 10, Bundle: 20, DIR: 30, FILLS: 18, Scene: 20, BEGIN: 2}),
        e
    );
})();
o.LoadGameBundleConfigs = h;
