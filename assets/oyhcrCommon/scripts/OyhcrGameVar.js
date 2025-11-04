var e = require;
var t = module;
var r = exports;
Object.defineProperty(r, "__esModule", {value: !0}),
    (r.SCENE_NAME =
        r.TaskID =
        r.TaskKind =
        r.LuckWheelInfo =
        r.SignInInfo =
        r.ShopProductKind =
        r.GameRewardType =
        r.WaysToObtain =
            void 0);
var n,
    i = e("OyhcrPlatformConfig"),
    a = (function () {
        function e() {}
        return (
            (e.appName = "偶遇火柴人"),
            (e.appNameAbbreviation = "oyhcr"),
            (e.version = "1.0.0"),
            (e.gv = 100),
            (e.appTopics = [e.appName, "解压小游戏", "闯关小游戏", "益智小游戏", "休闲小游戏"]),
            (e.releasePF = i.PLATFORM.TEST),
            (e.releasePF_SDK = i.SDK_TYPE.NONE),
            (e.releaseDataAnalysis_SDK = i.DATA_ANALYSIS_SDK_TYPE.NONE),
            (e.isHaveRemoteConfig = !1),
            (e.ENCRYPT_LOCAL_STORAGE = !1),
            (e.isNewUser = !0),
            (e.isFirstTime = !0),
            (e.lotteryTotalTimes = 1),
            (e.gameLaunchTime = 0),
            (e.totalPlayTime = 0),
            (e.enterHallTotalTime = 0),
            (e.showInsertADViewTotalTime = 0),
            e
        );
    })();
(r.default = a),
    (function (e) {
        (e[(e.FREE = 0)] = "FREE"),
            (e[(e.VIDEO = 1)] = "VIDEO"),
            (e[(e.SIGNIN = 2)] = "SIGNIN"),
            (e[(e.LOTTERY = 3)] = "LOTTERY"),
            (e[(e.MAKE = 4)] = "MAKE"),
            (e[(e.GOLD = 5)] = "GOLD");
    })(r.WaysToObtain || (r.WaysToObtain = {})),
    (function (e) {
        (e[(e.GOLD = 0)] = "GOLD"),
            (e[(e.SKIN = 1)] = "SKIN"),
            (e[(e.POWER = 2)] = "POWER"),
            (e[(e.DIAMOND = 3)] = "DIAMOND"),
            (e[(e.ROLE = 4)] = "ROLE"),
            (e[(e.PROPS = 5)] = "PROPS");
    })((n = r.GameRewardType || (r.GameRewardType = {}))),
    (function (e) {
        (e[(e.BG = 0)] = "BG"),
            (e[(e.CABINET = 1)] = "CABINET"),
            (e[(e.PET = 2)] = "PET"),
            (e[(e.TABLE = 3)] = "TABLE");
    })(r.ShopProductKind || (r.ShopProductKind = {}));
var o = (function () {
    function e() {}
    return (
        (e.REWARD = [
            [{type: n.GOLD, index: 0, num: 3e3, desc: "3000"}],
            [{type: n.ROLE, index: 1, num: 1, desc: "招财猫"}],
            [{type: n.GOLD, index: 0, num: 5e3, desc: "5000"}],
            [{type: n.GOLD, index: 0, num: 8e3, desc: "8000"}],
            [{type: n.GOLD, index: 0, num: 1e4, desc: "10000"}],
            [{type: n.GOLD, index: 0, num: 12e3, desc: "12000"}],
            [
                {type: n.PROPS, index: 2, num: 11, desc: "超级金币"},
                {type: n.PROPS, index: 3, num: 12, desc: "危险预警"},
                {type: n.GOLD, index: 0, num: 15e3, desc: "15000"}
            ]
        ]),
        e
    );
})();
r.SignInInfo = o;
var s = (function () {
    function e() {}
    return (
        (e.REWARD = [
            [
                {type: 2, index: 1, num: 1, desc: ""},
                {type: 3, index: 2, num: 1, desc: ""},
                {type: 4, index: 3, num: 1, desc: ""},
                {type: 5, index: 4, num: 1, desc: ""},
                {type: 6, index: 5, num: 1, desc: ""},
                {type: 7, index: 6, num: 1, desc: ""}
            ],
            [
                {type: 2, index: 2, num: 1, desc: ""},
                {type: 3, index: 3, num: 1, desc: ""},
                {type: 4, index: 4, num: 1, desc: ""},
                {type: 5, index: 5, num: 1, desc: ""},
                {type: 6, index: 6, num: 1, desc: ""},
                {type: 7, index: 7, num: 1, desc: ""}
            ],
            [
                {type: 2, index: 3, num: 1, desc: ""},
                {type: 3, index: 4, num: 1, desc: ""},
                {type: 4, index: 5, num: 1, desc: ""},
                {type: 5, index: 6, num: 1, desc: ""},
                {type: 6, index: 7, num: 1, desc: ""},
                {type: 7, index: 8, num: 1, desc: ""}
            ]
        ]),
        e
    );
})();
(r.LuckWheelInfo = s),
    (function (e) {
        (e[(e.DAILY_TASK = 0)] = "DAILY_TASK"), (e[(e.ACHIEVEMENT = 1)] = "ACHIEVEMENT");
    })(r.TaskKind || (r.TaskKind = {})),
    (function (e) {
        (e[(e.LEVEL_UP = 0)] = "LEVEL_UP"), (e[(e.COLLECT_GOLD = 1)] = "COLLECT_GOLD");
    })(r.TaskID || (r.TaskID = {})),
    (function (e) {
        (e.LOADING_SCENE = ""), (e.HOME_SCENE = "oyhcrHomeScene"), (e.GAME_SCENE = "oyhcrGameScene");
    })(r.SCENE_NAME || (r.SCENE_NAME = {}));
