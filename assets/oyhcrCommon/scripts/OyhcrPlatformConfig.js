var e = require;
var t = module;
var r = exports;
Object.defineProperty(r, "__esModule", {value: !0}),
    (r.DATA_ANALYSIS_SDK_TYPE = r.SDK_TYPE = r.REPORT_KEY = r.PLATFORM_CHANNEL_NAME = r.PLATFORM = void 0),
    (function (e) {
        (e[(e.TEST = 0)] = "TEST"),
            (e[(e.VIVO = 1)] = "VIVO"),
            (e[(e.OPPO = 2)] = "OPPO"),
            (e[(e.QQ = 3)] = "QQ"),
            (e[(e.WX = 4)] = "WX"),
            (e[(e.TOUTIAO = 5)] = "TOUTIAO");
    })(r.PLATFORM || (r.PLATFORM = {})),
    (function (e) {
        (e.TEST = ""), (e.VIVO = "vivo"), (e.OPPO = "oppo"), (e.QQ = "qq"), (e.WX = "wx"), (e.TOUTIAO = "tt");
    })(r.PLATFORM_CHANNEL_NAME || (r.PLATFORM_CHANNEL_NAME = {})),
    (function (e) {
        (e.GAME_LOADING = "gameLoading"),
            (e.GAME_LOAD_SUB_PACKAGE_FINISH = "gameLoadSubPackageFinish"),
            (e.GAME_ENTER_HALL = "gameEnterHall"),
            (e.GAME_NEW_USER_GUIDE = "gameNewUserGuide"),
            (e.GAME_TASK_OPEN = "gameTaskOpen"),
            (e.GAME_TASK_GET_REWARD = "gameTaskGetReward"),
            (e.GAME_SIGN_IN = "gameSignIn"),
            (e.GAME_LUCK_WHEEL = "gameLuckWheel");
    })(r.REPORT_KEY || (r.REPORT_KEY = {})),
    (function (e) {
        (e[(e.NONE = 0)] = "NONE"),
            (e[(e.LW = 1)] = "LW"),
            (e[(e.LW_OPPO = 2)] = "LW_OPPO"),
            (e[(e.LW_VIVO = 3)] = "LW_VIVO"),
            (e[(e.SS = 4)] = "SS"),
            (e[(e.HG = 5)] = "HG");
    })(r.SDK_TYPE || (r.SDK_TYPE = {})),
    (function (e) {
        (e[(e.NONE = 0)] = "NONE"), (e[(e.UM = 1)] = "UM");
    })(r.DATA_ANALYSIS_SDK_TYPE || (r.DATA_ANALYSIS_SDK_TYPE = {}));
