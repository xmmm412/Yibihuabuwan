var e = require;
var t = module;
var r = exports;
Object.defineProperty(r, "__esModule", {value: !0});
var n = e("NumberUtil"),
    i = e("TimeUtil"),
    a = e("OyhcrCore"),
    o = e("OyhcrGameVar"),
    s = e("OyhcrGameConfig"),
    c = (function () {
        function e() {}
        return (
            (e.init = function () {
                this.IS_INIT ||
                    ((this.IS_INIT = !0),
                    cc.log("【start init OyhcrUserInfo】"),
                    e.initOyhcrUserInfo(),
                    e.initUserOtherFunctionData(),
                    e.initSoundSetting(),
                    e.dealOutLine(),
                    (e.TOG_VIDEO_SWITCH = !0),
                    cc.log("【init OyhcrUserInfo success】"));
            }),
            (e.flowDY = function () {
                cc.sys.localStorage.setItem(e.IS_FLOW_DOUYIN_KEY, !0);
            }),
            (e.isFlowDY = function () {
                return !!cc.sys.localStorage.getItem(e.IS_FLOW_DOUYIN_KEY);
            }),
            (e.reSet = function () {
                cc.sys.localStorage.setItem(e.PLAYER_INFO_KEY, ""),
                    cc.sys.localStorage.setItem(e.LAST_TIME_KEY, ""),
                    cc.sys.localStorage.setItem(e.SOUND_SETING_KEY, ""),
                    cc.sys.localStorage.setItem(e.GUIDE_CONFIG_KEY, ""),
                    cc.sys.localStorage.setItem(e.SIGNIN_INFO_KEY, ""),
                    cc.sys.localStorage.setItem(e.GAME_PROTOCOL_KEY, "");
            }),
            (e.isNewGuideLevel = function () {
                return -1 != e.GUIDE_LEVEL.indexOf(e.CUR_SELECT_LEVEL);
            }),
            (e.updateUserCurInLevel = function () {
                e.CUR_IN_LEVEL = e.CUR_SELECT_LEVEL;
            }),
            (e.updateProductInfo = function (t, r) {
                if (e.PRODUCT_INFO[t]) {
                    for (var n = 0; n < e.PRODUCT_INFO[t].length; n++) {
                        if (e.PRODUCT_INFO[t][n].id == r.id) {
                            e.PRODUCT_INFO[t].splice(n, 1, r);
                            break;
                        }
                    }
                    e.saveOyhcrUserInfo();
                }
            }),
            (e.initOyhcrUserInfo = function () {
                var t = cc.sys.localStorage.getItem(e.PLAYER_INFO_KEY);
                if ((cc.log("读取玩家数据", t), t)) {
                    o.default.lotteryTotalTimes = 0;
                    var r = JSON.parse(t);
                    cc.log("读取玩家数据playerInfo", r), e.praseOyhcrUserInfo(r), e.praseLevelInfo();
                } else e.createOyhcrUserInfo();
            }),
            (e.createOyhcrUserInfo = function () {
                (e.CUR_LEVEL = 1), (e.CUR_SHOW_LEVEL = 1), e.praseOyhcrUserInfo(), e.saveOyhcrUserInfo();
            }),
            (e.saveOyhcrUserInfo = function () {
                if (e.INIT_FINISH) {
                    var t = {curLevel: e.CUR_LEVEL, curShowLevel: e.CUR_SHOW_LEVEL};
                    cc.log("保存用户信息", t), cc.sys.localStorage.setItem(e.PLAYER_INFO_KEY, JSON.stringify(t));
                } else cc.error("未初始化完成");
            }),
            (e.praseOyhcrUserInfo = function (t) {
                void 0 === t && (t = null),
                    t && ((e.CUR_LEVEL = t.curLevel), (e.CUR_SHOW_LEVEL = t.curLevel), (o.default.isNewUser = !1)),
                    (e.CUR_SELECT_LEVEL = e.CUR_LEVEL),
                    (e.CUR_IN_LEVEL = e.CUR_LEVEL),
                    (e.INIT_FINISH = !0);
            }),
            (e.praseLevelInfo = function () {}),
            (e.initSoundSetting = function () {
                var t = cc.sys.localStorage.getItem(e.SOUND_SETING_KEY);
                (e.SOUND_SETING_DATA = t ? JSON.parse(t) : {musicVal: 0.5, effectVal: 0.5, shake: !1}),
                    a.default.AudioManager.setMusicVolume(e.SOUND_SETING_DATA.musicVal),
                    a.default.AudioManager.setEffectVolume(e.SOUND_SETING_DATA.effectVal),
                    cc.sys.localStorage.setItem(e.SOUND_SETING_KEY, JSON.stringify(e.SOUND_SETING_DATA));
            }),
            (e.initUserOtherFunctionData = function () {
                e.initSignInInfo(), e.initTipNum();
            }),
            (e.saveCurRecoverTime = function () {
                var t = cc.sys.now();
                cc.sys.localStorage.setItem(e.LAST_TIME_KEY, t);
            }),
            (e.dealOutLine = function () {
                var t = cc.sys.now(),
                    r = cc.sys.localStorage.getItem(e.LAST_TIME_KEY);
                if (r) {
                    (r = parseInt(r, 10)), i.default.isNewDay(r, t) && e.reSetChance();
                    var n = Math.floor((t - r) / 1e3);
                    if (n > 0) {
                        var a = i.default.diffTime(r, t);
                        a.timeArr[1], cc.log("离线时长------>", r, t, n, a.returnStr);
                    }
                }
                cc.sys.localStorage.setItem(e.LAST_TIME_KEY, t);
            }),
            (e.getUserGold = function () {
                return n.default.numberFormat(e.CUR_GOLD);
            }),
            (e.updateUserGold = function (t, r) {
                void 0 === r && (r = !1);
                var i,
                    o = !1;
                return (
                    r
                        ? (i = n.default.plus(e.CUR_GOLD, t)).success && ((e.CUR_GOLD = i.value), (o = !0))
                        : (i = n.default.minus(e.CUR_GOLD, t)) && i.success && ((e.CUR_GOLD = i.value), (o = !0)),
                    o && (a.default.EventManager.emit("userGold_updateGold"), e.saveOyhcrUserInfo()),
                    o
                );
            }),
            (e.getReward = function (t, r, i) {
                void 0 === i && (i = !0);
                var s = !1,
                    c = "";
                switch (t) {
                    case o.GameRewardType.GOLD:
                        (s = e.updateUserGold(r.num, r.isPlus)),
                            cc.log("获取奖励 金币", r.num),
                            (c = "恭喜获得" + n.default.numberFormat(r.num) + "金币!"),
                            e.updateTaskInfo(o.TaskKind.DAILY_TASK, o.TaskID.COLLECT_GOLD, r.num, !0);
                }
                return c && i && a.default.PopupManager.showPrompt({content: c}), s;
            }),
            (e.setCurSceneName = function (e) {
                var t = null;
                switch (e) {
                    case o.SCENE_NAME.LOADING_SCENE:
                        t = o.SCENE_NAME.LOADING_SCENE;
                        break;
                    case o.SCENE_NAME.HOME_SCENE:
                        t = o.SCENE_NAME.HOME_SCENE;
                        break;
                    case o.SCENE_NAME.GAME_SCENE:
                        t = o.SCENE_NAME.GAME_SCENE;
                }
                t && (this.CUR_SCENE = t);
            }),
            (e.getCurSceneName = function () {
                return this.CUR_SCENE;
            }),
            (e.reSetChance = function () {}),
            (e.isFinishGuide = function () {
                return !!cc.sys.localStorage.getItem(e.GUIDE_CONFIG_KEY);
            }),
            (e.initSignInInfo = function () {
                var t = cc.sys.localStorage.getItem(this.SIGNIN_INFO_KEY);
                t
                    ? ((t = JSON.parse(t)), (e.CUR_SIGNIN_INFO = t), (e.CUR_SIGNIN_DAY = t.signInDay))
                    : (e.CUR_SIGNIN_INFO = null);
            }),
            (e.isCanSignIn = function () {
                var t = !1;
                if (e.CUR_SIGNIN_INFO) {
                    var r = e.CUR_SIGNIN_INFO.lastSignInTime;
                    (r = parseInt(r, 10)), (cc.sys.now() - r) / 1e3 >= e.SIGNIN_CD_TIME && (t = !0);
                } else t = !0;
                return t;
            }),
            (e.signIn = function () {
                var t = cc.sys.now();
                e.CUR_SIGNIN_DAY++;
                var r = {lastSignInTime: t, signInDay: e.CUR_SIGNIN_DAY};
                e.CUR_SIGNIN_INFO || (e.CUR_SIGNIN_INFO = r),
                    cc.sys.localStorage.setItem(e.SIGNIN_INFO_KEY, JSON.stringify(r));
            }),
            (e.getCountDownTimeSignIn = function () {
                var t = "";
                if (e.CUR_SIGNIN_INFO) {
                    var r = e.CUR_SIGNIN_INFO.lastSignInTime;
                    r = parseInt(r, 10);
                    var n = cc.sys.now(),
                        a = 1e3 * e.SIGNIN_CD_TIME - (n - r);
                    a > 0 && (t = i.default.msToHMS(a)), cc.log("倒计时------>", t);
                }
                return t;
            }),
            (e.isAgreeUserProtocol = function () {
                return !!cc.sys.localStorage.getItem(e.GAME_PROTOCOL_KEY);
            }),
            (e.initTipNum = function () {
                var t = cc.sys.localStorage.getItem(e.TIP_NUM_KEY);
                e.TIP_NUM = t ? JSON.parse(t) : 0;
            }),
            (e.saveTipNum = function () {
                cc.sys.localStorage.setItem(e.TIP_NUM_KEY, JSON.stringify(e.TIP_NUM));
            }),
            (e.updateLevel = function () {
                e.CUR_SELECT_LEVEL++,
                    e.CUR_SHOW_LEVEL++,
                    (e.CUR_SELECT_LEVEL =
                        e.CUR_SELECT_LEVEL > s.default.MAX_LEVEL ? s.default.MAX_LEVEL : e.CUR_SELECT_LEVEL),
                    (e.CUR_SHOW_LEVEL =
                        e.CUR_SHOW_LEVEL > s.default.MAX_LEVEL ? s.default.MAX_LEVEL : e.CUR_SHOW_LEVEL),
                    e.CUR_SELECT_LEVEL > e.CUR_LEVEL && (e.CUR_LEVEL = e.CUR_SELECT_LEVEL),
                    e.saveOyhcrUserInfo();
            }),
            (e.checkEnoughGold = function (t) {
                var r = !0;
                return n.default.minus(e.CUR_GOLD, t).success && (r = !1), r;
            }),
            (e.initTaskInfo = function () {
                var t = cc.sys.localStorage.getItem(e.TASK_INFO_KEY);
                if (t) e.TASK_INFO = JSON.parse(t);
                else {
                    e.TASK_INFO = [[], []];
                    for (var r = s.default.ALL_TASK_INFO.length, n = 0; n < r; n++) {
                        for (var i = s.default.ALL_TASK_INFO[n], a = 0; a < i.length; a++) {
                            var o = {id: i[a].id, value: 0, target: []};
                            e.TASK_INFO[n].push(o);
                        }
                    }
                    e.saveTaskInfo();
                }
            }),
            (e.reSetDailyTask = function () {
                e.TASK_INFO[0] = [];
                for (var t = s.default.ALL_TASK_INFO[0], r = 0; r < t.length; r++) {
                    var n = {id: t[r].id, value: 0, target: []};
                    e.TASK_INFO[0].push(n);
                }
                e.saveTaskInfo();
            }),
            (e.saveTaskInfo = function () {
                cc.sys.localStorage.setItem(e.TASK_INFO_KEY, JSON.stringify(e.TASK_INFO));
            }),
            (e.updateTaskInfo = function (t, r, n, i) {
                void 0 === i && (i = !1);
                for (var a = e.TASK_INFO[t], o = 0; o < a.length; o++) {
                    var s = a[o];
                    if (s.id == r) {
                        i ? (s.value += n) : (s.value = n), (a[o] = s), e.saveTaskInfo();
                        break;
                    }
                }
            }),
            (e.getUserTaskInfoByID = function (t, r) {
                for (var n = null, i = e.TASK_INFO[t], a = 0; a < i.length; a++) {
                    var o = i[a];
                    if (o.id == r) {
                        n = o;
                        break;
                    }
                }
                return n;
            }),
            (e.getCurTask = function (t, r) {
                var n = e.getUserTaskInfoByID(t, r),
                    i = s.default.getTaskInfo(t, r),
                    a = i.info,
                    o = !1;
                a.length == n.target.length && (o = !0);
                for (var c = null, u = 0; u < a.length; u++) {
                    var l = a[u];
                    if (
                        ((c = {curValue: n.value, target: l.target, reward: l.reward, taskData: i, isFinish: o}),
                        !n.target.includes(l.target))
                    )
                        break;
                }
                return c;
            }),
            (e.getTaskReward = function (t, r) {
                for (
                    var n = e.getUserTaskInfoByID(t, r), i = s.default.getTaskInfo(t, r).info, a = 0;
                    a < i.length;
                    a++
                ) {
                    var c = i[a];
                    if (!n.target.includes(c.target) && c.target <= n.value) {
                        n.target.push(c.target), e.setUserTaskInfo(t, r, n);
                        var u = c.reward;
                        e.getReward(o.GameRewardType.GOLD, {num: u, isPlus: !0}, !1);
                        break;
                    }
                }
            }),
            (e.setUserTaskInfo = function (t, r, n) {
                for (var i = e.TASK_INFO[t], a = 0; a < i.length; a++) {
                    var o = i[a];
                    if (o.id == r) {
                        (o = n), e.saveTaskInfo();
                        break;
                    }
                }
            }),
            (e.checkCurrLevel = function () {
                this.judgeChellengeLevel(e.CUR_LEVEL) && !this.checkChellengeLevelPlayed(e.CUR_LEVEL) && e.CUR_LEVEL++;
            }),
            (e.judgeChellengeLevel = function (e) {
                return !(
                    s.default.ChallengeLevelInterval <= 0 ||
                    0 == s.default.isShowChallengePanel ||
                    e <= 3 ||
                    (e - 3) % (s.default.ChallengeLevelInterval + 1) != 0
                );
            }),
            (e.getLocalChallengeData = function () {
                var t = cc.sys.localStorage.getItem(e.CHALLENGE_DATA_KEY);
                if (t) {
                    var r = JSON.parse(t);
                    e.ChallengeData = r;
                }
            }),
            (e.entryChellengelevel = function (t) {
                console.log("entryChellengelevel", t),
                    e.ChallengeData[t] ||
                        ((e.ChallengeData[t] = t),
                        cc.sys.localStorage.setItem(e.CHALLENGE_DATA_KEY, JSON.stringify(e.ChallengeData)));
            }),
            (e.checkChellengeLevelPlayed = function (t) {
                return !!e.ChallengeData[t];
            }),
            (e.INIT_FINISH = !1),
            (e.RECOVER_TIME = 360),
            (e.MAX_POWER = 30),
            (e.NOMAL_REWARD = 1),
            (e.VIDEO_REWARD = 6),
            (e.EXPEND_POWER = -3),
            (e.BBX_VIDEO_ICON_TYPE = 0),
            (e.CUR_SCENE = o.SCENE_NAME.LOADING_SCENE),
            (e.CUR_IN_LEVEL = 1),
            (e.CUR_SELECT_LEVEL = 1),
            (e.CUR_POWER = e.MAX_POWER),
            (e.CUR_RECOVER_TIME = e.RECOVER_TIME),
            (e.CUR_SIGNIN_INFO = null),
            (e.CUR_SIGNIN_DAY = 0),
            (e.GUIDE_LEVEL = [1]),
            (e.IS_FINISH_NEW_USER_GUIDE = !1),
            (e.SHOW_NINE_BOX_COUNT = 0),
            (e.SIGNIN_CD_TIME = 86400),
            (e.TOG_VIDEO_SWITCH = !1),
            (e.PLAY_GAME_COUNT = 0),
            (e.PLAY_COUNTS_NEW_PRODUCT = 0),
            (e.BTN_CHANGE_COUNT = 0),
            (e.SOUND_SETING_DATA = {musicVal: 0.5, effectVal: 0.5, shake: !1}),
            (e.PLAYER_INFO_KEY = o.default.appNameAbbreviation + "_PLAYER_INFO"),
            (e.LAST_TIME_KEY = o.default.appNameAbbreviation + "_LAST_TIME"),
            (e.IS_FLOW_DOUYIN_KEY = o.default.appNameAbbreviation + "_IS_FLOW_DOUYIN_KEY"),
            (e.SOUND_SETING_KEY = o.default.appNameAbbreviation + "_SOUND_SETING_KEY"),
            (e.GUIDE_CONFIG_KEY = o.default.appNameAbbreviation + "GUIDE_CONFIG_KEY"),
            (e.SIGNIN_INFO_KEY = o.default.appNameAbbreviation + "_SIGNIN_INFO_KEY"),
            (e.GAME_PROTOCOL_KEY = o.default.appNameAbbreviation + "_GAME_PROTOCOL_KEY"),
            (e.ROLE_INFO_KEY = o.default.appNameAbbreviation + "_ROLE_INFO_KEY"),
            (e.TASK_INFO_KEY = o.default.appNameAbbreviation + "_TASK_INFO_KEY"),
            (e.TIP_NUM_KEY = o.default.appNameAbbreviation + "_TIP_NUM_KEY"),
            (e.CUR_INK_SKILL_MAX_LV = 100),
            (e.CUR_HEIGHT_SKILL_MAX_LV = 100),
            (e.CUR_SPEED_SKILL_MAX_LV = 100),
            (e.CUR_INK_VALUE = 0),
            (e.CUR_HEIGHT_VALUE = 0),
            (e.CUR_SPEED_VALUE = 0),
            (e.CUR_HEIGHT_LV = 0),
            (e.CUR_SPEED_LV = 0),
            (e.CUR_LEVEL = 1),
            (e.CUR_SHOW_LEVEL = 1),
            (e.PRODUCT_INFO = {}),
            (e.CUR_GOLD = "0"),
            (e.TASK_INFO = [[], []]),
            (e.TIP_NUM = 0),
            (e.IS_INIT = !1),
            (e.ChallengeData = {}),
            (e.CHALLENGE_DATA_KEY = "CHALLENGE_DATA_KEY"),
            e
        );
    })();
r.default = c;
