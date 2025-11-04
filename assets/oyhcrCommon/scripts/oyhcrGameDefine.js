var e = require;
var t = module;
var r = exports;
Object.defineProperty(r, "__esModule", {value: !0}),
    (r.GameInfo =
        r.GameSceneNames =
        r.PrefabPath =
        r.ColliderTag =
        r.ColliderGroup =
        r.PropsType =
        r.EventType =
        r.RoleType =
        r.SkillType =
        r.GameConstant =
            void 0),
    (function (e) {
        (e[(e.POWERFUL_INK_VALUE = 10)] = "POWERFUL_INK_VALUE"),
            (e[(e.SUPER_INK = 20)] = "SUPER_INK"),
            (e[(e.RAIN_BOW_INK = 200)] = "RAIN_BOW_INK");
    })(r.GameConstant || (r.GameConstant = {})),
    (function (e) {
        (e[(e.NONE = 0)] = "NONE"),
            (e[(e.INK = 1)] = "INK"),
            (e[(e.HEIGHT = 2)] = "HEIGHT"),
            (e[(e.SPEED = 3)] = "SPEED");
    })(r.SkillType || (r.SkillType = {})),
    (function (e) {
        (e[(e.NORMAL_CAT = 0)] = "NORMAL_CAT"),
            (e[(e.YELLOW_CAT = 1)] = "YELLOW_CAT"),
            (e[(e.GOLD_CAT = 2)] = "GOLD_CAT"),
            (e[(e.BLACK_CAT = 3)] = "BLACK_CAT"),
            (e[(e.WHIRT_CAT = 4)] = "WHIRT_CAT"),
            (e[(e.FAT_CAT = 5)] = "FAT_CAT");
    })(r.RoleType || (r.RoleType = {})),
    (function (e) {
        (e[(e.POWERFUL_INK = 0)] = "POWERFUL_INK"),
            (e[(e.SUPER_INK = 1)] = "SUPER_INK"),
            (e[(e.CLOUD = 2)] = "CLOUD"),
            (e[(e.RAIN_BOW = 3)] = "RAIN_BOW"),
            (e[(e.DASH = 4)] = "DASH"),
            (e[(e.BOUNCE = 5)] = "BOUNCE"),
            (e[(e.GRAVITY_BALL = 6)] = "GRAVITY_BALL"),
            (e[(e.RAIN_BOW_CHANNEL = 7)] = "RAIN_BOW_CHANNEL"),
            (e[(e.COLLISION = 8)] = "COLLISION"),
            (e[(e.RAIN_BOW_INK = 9)] = "RAIN_BOW_INK"),
            (e[(e.SUPER_JUMP = 10)] = "SUPER_JUMP");
    })(r.EventType || (r.EventType = {})),
    (function (e) {
        (e[(e.POWERFUL_INK = 0)] = "POWERFUL_INK"),
            (e[(e.SUPER_INK = 1)] = "SUPER_INK"),
            (e[(e.RAIN_BOW_INK = 2)] = "RAIN_BOW_INK"),
            (e[(e.DASH = 3)] = "DASH"),
            (e[(e.BOUNCE = 4)] = "BOUNCE"),
            (e[(e.GRAVITY_BALL = 5)] = "GRAVITY_BALL"),
            (e[(e.RAIN_BOW_CHANNEL = 6)] = "RAIN_BOW_CHANNEL"),
            (e[(e.BAMBO_ODRAGONFLY = 7)] = "BAMBO_ODRAGONFLY"),
            (e[(e.ROCKET = 8)] = "ROCKET"),
            (e[(e.CLOUD = 9)] = "CLOUD"),
            (e[(e.RAIN_BOW = 10)] = "RAIN_BOW"),
            (e[(e.SUPER_GOLD = 11)] = "SUPER_GOLD"),
            (e[(e.DANGER_WARNING = 12)] = "DANGER_WARNING");
    })(r.PropsType || (r.PropsType = {})),
    (function (e) {
        (e.DEFAULT = "default"),
            (e.UI = "UI"),
            (e.BG = "BG"),
            (e.ROLE = "ROLE"),
            (e.LINE = "LINE"),
            (e.WALL = "WALL"),
            (e.PROPS = "PROPS"),
            (e.OBSTACLE = "OBSTACLE");
    })(r.ColliderGroup || (r.ColliderGroup = {})),
    (function (e) {
        (e[(e.DEFAULT = 0)] = "DEFAULT"),
            (e[(e.GROUND = 101)] = "GROUND"),
            (e[(e.CLOUD = 201)] = "CLOUD"),
            (e[(e.RAIN_BOW = 202)] = "RAIN_BOW"),
            (e[(e.DASH = 203)] = "DASH"),
            (e[(e.BOUNCE = 204)] = "BOUNCE"),
            (e[(e.GRAVITY_BALL = 205)] = "GRAVITY_BALL"),
            (e[(e.RAIN_BOW_CHANNEL = 206)] = "RAIN_BOW_CHANNEL"),
            (e[(e.POWERFUL_INK = 207)] = "POWERFUL_INK"),
            (e[(e.SUPER_INK = 208)] = "SUPER_INK"),
            (e[(e.RAIN_BOW_INK = 209)] = "RAIN_BOW_INK"),
            (e[(e.BAMBO_ODRAGONFLY = 210)] = "BAMBO_ODRAGONFLY"),
            (e[(e.ROCKET = 211)] = "ROCKET"),
            (e[(e.SUPER_GOLD = 212)] = "SUPER_GOLD");
    })(r.ColliderTag || (r.ColliderTag = {})),
    (function (e) {
        (e.SETTING = "prefab/node_setting"),
            (e.GAME_RESULT = "prefab/node_gameResult"),
            (e.LEVEL_MAP = "prefab/node_levelMap"),
            (e.CHANLLENGE = "prefab/node_gameChallenge"),
            (e.TIPS_PANEL = "prefab/node_gameTips"),
            (e.NODe_TIPS = "prefab/node_tips");
    })(r.PrefabPath || (r.PrefabPath = {})),
    (function (e) {
        (e.Game = "game"), (e.Home = "home"), (e.Load = "load");
    })(r.GameSceneNames || (r.GameSceneNames = {}));
var n = (function () {
    function e() {}
    return (
        (e.reSet = function () {
            (this.isInGame = !1),
                (this.isInResult = !1),
                (this.isGameOver = !1),
                (this.gameEventStep = 0),
                (this.gameLVNode = null);
        }),
        (e.isInGame = !1),
        (e.isInResult = !1),
        (e.isGameOver = !1),
        (e.gameEventStep = 0),
        (e.gameLVNode = null),
        (e.CurrentSceneName = ""),
        e
    );
})();
r.GameInfo = n;
