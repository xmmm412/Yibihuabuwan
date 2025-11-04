var e = require;
var t = module;
var o = e("UtilLog"),
    n = e("UtilStorage"),
    i = e("UtilPlatform"),
    r = e("UtilConfig"),
    a = r.GENDER.MAN,
    s = function s() {
        return "游客_" + Math.floor(1e5 * Math.random());
    },
    c = {
        _mIsInited: !1,
        _mIsNeedSave: !1,
        _mUserInfoMap: null,
        init: function init(e) {
            if (!this._mIsInited) {
                this._mSyncData = e;
                var t = n.getLocal("key_utilUserInfoMap");
                if (null == t || "" === t) {
                    var o = s();
                    (this._mUserInfoMap = {
                        id: 0,
                        name: o,
                        gender: a,
                        age: 0,
                        motto: "",
                        avatarUrl: "avatar/lobby_sp_default",
                        isRemoteUrl: 0,
                        level: 0,
                        experience: 0,
                        vipLevel: 0,
                        totalCharge: 0,
                        isRemoveAds: 0,
                        weekHighestScore: 0,
                        highestScore: 0,
                        challengeMinDurationEveryday: 1e7,
                        gold: 0
                    }),
                        (this._mIsNeedSave = !0);
                } else this._mUserInfoMap = JSON.parse(t);
                this.save(), (this._mIsInited = !0);
            }
        },
        save: function save() {
            if (this._mIsNeedSave) {
                var e = JSON.stringify(this._mUserInfoMap);
                n.setLocal("key_utilUserInfoMap", e), (this._mIsNeedSave = !1);
            } else o.logTrace("UtilUserInfo - save - no need save");
        },
        updateUserInfo: function updateUserInfo(e) {
            if (
                ((this._mUserInfoMap.userId = e.userId),
                (this._mUserInfoMap.gender = e.userGender),
                e.userName && "" != e.userName && (this._mUserInfoMap.name = e.userName),
                e.userAvatar && "" != e.userAvatar)
            ) {
                var t = e.userAvatar || "HeadMan";
                (this._mUserInfoMap.avatarUrl = t),
                    -1 != t.indexOf("gameLobby")
                        ? (this._mUserInfoMap.isRemoteUrl = 0)
                        : (this._mUserInfoMap.isRemoteUrl = 1);
            }
            (this._mUserInfoMap.level = e.userStage),
                (this._mUserInfoMap.weekHighestScore = e.userWeeklyHighestScore),
                (this._mUserInfoMap.highestScore = e.userHighestScore),
                (this._mUserInfoMap.challengeMinDurationEveryday = e.userMinDurationEveryday),
                (this._mUserInfoMap.gold = e.userGold),
                (this._mIsNeedSave = !0),
                this.save(),
                "function" == typeof this.updateUserInfoCallback && this.updateUserInfoCallback();
        },
        getUserId: function getUserId() {
            var e = this._mUserInfoMap.userId;
            return (
                (e && "" != e) ||
                    ((e = Math.floor(1e5 * Math.random())),
                    (this._mUserInfoMap.userId = e),
                    (this._mIsNeedSave = !0),
                    this.save()),
                e
            );
        },
        setUserNameAndAvatar: function setUserNameAndAvatar(e, t) {
            var o = this;
            if ("" != e) {
                var n = new Map();
                n.set(ly.Constants.User_Info_Name, e), n.set(ly.Constants.User_Info_Image, t);
                var r = ly.getSelfUser();
                console.log("user = ", r),
                    r &&
                        r.submitUserInfo(n, function (e) {
                            0 == e
                                ? (i.showToast("更新名称成功"), o._mSyncData())
                                : 1 == e
                                ? i.showToast("更新名称失败")
                                : -1 == e
                                ? i.showToast("网络异常")
                                : i.showToast("发生未知错误");
                        });
            } else i.showToast("用户名不能为空!");
        },
        getUserName: function getUserName() {
            var e = this._mUserInfoMap.name;
            return (
                (e && "" != e) || ((e = s()), (this._mUserInfoMap.name = e), (this._mIsNeedSave = !0), this.save()), e
            );
        },
        setUserName: function setUserName(e, t) {
            var o = this;
            if ((void 0 === e && (e = ""), void 0 === t && (t = function t() {}), "" != e)) {
                this.updateUserInfoCallback = t;
                var n = new Map();
                n.set(ly.Constants.User_Info_Name, e);
                var r = ly.getSelfUser();
                r &&
                    r.submitUserInfo(n, function (e) {
                        0 == e
                            ? (i.showToast("更新名称成功"), o._mSyncData())
                            : 1 == e
                            ? i.showToast("更新名称失败")
                            : -1 == e
                            ? i.showToast("网络异常")
                            : i.showToast("发生未知错误");
                    });
            } else i.showToast("用户名不能为空!");
        },
        getUserGender: function getUserGender() {
            return this._mUserInfoMap.gender || a;
        },
        setUserGender: function setUserGender(e) {
            var t = this;
            void 0 === e && (e = a);
            var o = new Map();
            o.set(ly.Constants.User_Info_Sex, e);
            var n = ly.getSelfUser();
            n &&
                n.submitUserInfo(o, function (e) {
                    0 == e
                        ? (i.showToast("更新性别成功"), t._mSyncData())
                        : 1 == e
                        ? i.showToast("更新性别失败")
                        : -1 == e
                        ? i.showToast("网络异常")
                        : i.showToast("发生未知错误");
                });
        },
        getUserAge: function getUserAge() {
            return this._mUserInfoMap.age || 0;
        },
        setUserAge: function setUserAge(e) {
            void 0 === e && (e = 0),
                this._mUserInfoMap.age == e
                    ? o.logTrace("UtilUserInfo - setUserAge value is same")
                    : ((this._mUserInfoMap.age = e), (this._mIsNeedSave = !0), this.save());
        },
        getUserMotto: function getUserMotto() {
            return this._mUserInfoMap.motto || "";
        },
        setUserMotto: function setUserMotto(e) {
            void 0 === e && (e = ""),
                this._mUserInfoMap.motto == e
                    ? o.logTrace("UtilUserInfo - setUserMotto value is same")
                    : ((this._mUserInfoMap.motto = e), (this._mIsNeedSave = !0), this.save());
        },
        isUserAvatarUrlRemote: function isUserAvatarUrlRemote() {
            return this._mUserInfoMap.isRemoteUrl;
        },
        getUserAvatarUrl: function getUserAvatarUrl() {
            var e,
                t = this._mUserInfoMap.avatarUrl || "";
            return (
                (t && "" != t) ||
                    (this._mUserInfoMap.isRemoteUrl
                        ? ((e = Math.floor(823 * Math.random()) + 1) < 1 && (e = 1),
                          e > 823 && (e = 823),
                          (t =
                              "https://oss.leyungame.com/proj_smallgame/game_chineseChess/_avatar/ly_avatar_" +
                              e +
                              ".png"))
                        : (t =
                              this._mUserInfoMap.gender == r.GENDER.MAN
                                  ? "avatar/lobby_sp_man"
                                  : this._mUserInfoMap.gender == r.GENDER.FEMALE
                                  ? "avatar/lobby_sp_woman"
                                  : "avatar/lobby_sp_unknow"),
                    -1 != t.indexOf("avatar")
                        ? (this._mUserInfoMap.isRemoteUrl = 0)
                        : (this._mUserInfoMap.isRemoteUrl = 1),
                    (this._mUserInfoMap.avatarUrl = t),
                    (this._mIsNeedSave = !0),
                    this.save()),
                t
            );
        },
        setUserAvatarUrl: function setUserAvatarUrl(e) {
            var t = this,
                o = new Map();
            o.set(ly.Constants.User_Info_Image, e);
            var n = ly.getSelfUser();
            n &&
                n.submitUserInfo(o, function (e) {
                    0 == e
                        ? (i.showToast("更新头像成功"), t._mSyncData())
                        : 1 == e
                        ? i.showToast("更新头像失败")
                        : -1 == e
                        ? i.showToast("网络异常")
                        : i.showToast("发生未知错误");
                });
        },
        addUserStage: function addUserStage(e, t) {
            var o = this;
            if ((void 0 === e && (e = 1), void 0 === t && (t = !0), t)) {
                var i = this.getUserStage() + e;
                n.setLocal("key_utilUserStage", i, !0);
            }
            var r = ly.getSelfUser();
            r &&
                r.submitStage(e, function (e) {
                    0 == e && o._mSyncData();
                });
        },
        getUserStage: function getUserStage() {
            var e = (this._mUserInfoMap && this._mUserInfoMap.level && parseInt(this._mUserInfoMap.level)) || 0,
                t = n.getLocal("key_utilUserStage", !0),
                o = e;
            if ((t = parseInt(t)) && (o = e > t ? e : t) > e) {
                var i = o - e;
                this.addUserStage(i, !1);
            }
            return o;
        },
        getUserGold: function getUserGold() {
            return this._mUserInfoMap.gold || 0;
        },
        addUserGold: function addUserGold(e, t) {
            var o = this,
                n = ly.getSelfUser(),
                i = Number.parseInt(n.getUserId()),
                r = e + n.getUserInfo().gold;
            console.log("____user_id_______submitGold = ", i),
                n &&
                    n.submitGold(r, function (e) {
                        0 == e ? (o._mSyncData(), t && t(!0)) : t && t(!1);
                    });
        },
        setUserScore: function setUserScore(e) {
            var t = this,
                o = ly.getSelfUser();
            o &&
                o.submitScore &&
                o.submitScore(e, function (e) {
                    0 == e && t._mSyncData();
                });
        },
        addUserScore: function addUserScore(e) {
            var t = this,
                o = this.getHighestScore() + e;
            console.log("addUserScore - score:", o, "changeScore:", e);
            var n = ly.getSelfUser();
            n &&
                n.submitScore &&
                n.submitScore(o, function (e) {
                    0 == e && t._mSyncData();
                });
        },
        setChallengeMinDurationEveryday: function setChallengeMinDurationEveryday(e) {
            var t = this;
            if (e < (this._mUserInfoMap.challengeMinDurationEveryday || 1e7)) {
                var o = ly.getSelfUser();
                o &&
                    o.submitChallengeDuration(e, function (e) {
                        0 == e && t._mSyncData();
                    });
            } else console.log("UtilUserInfo - setChallengeMinDurationEveryday - not best");
        },
        getChallengeMinDurationEveryday: function getChallengeMinDurationEveryday() {
            return this._mUserInfoMap.challengeMinDurationEveryday || 1e7;
        }
    };
t.exports = c;
