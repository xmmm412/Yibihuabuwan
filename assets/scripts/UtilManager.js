var e = require;
var t = module;
var o = e("UtilPlatform"),
    n = e("UtilAudio"),
    i = e("UtilLog"),
    r = e("UtilGoods"),
    a = e("UtilUserInfo"),
    s = e("UtilConfig"),
    c = e("UtilAd"),
    l = {
        DEFAULT_LOADING_TIPS: "正在努力加载中, 请稍后...",
        DEFAULT_LOADING_SCENE_NAME: "lobby_loading",
        DEFAULT_NEXT_SCENE_NAME: "lobby_lobby",
        _mStrLoadingTips: "正在努力加载中, 请稍后...",
        _mStrNextSceneName: "",
        _mIsSceneChanged: !0,
        _mCanOpenExit: !0,
        _mIsInited: !1,
        _mGameId: null,
        _mListener: [],
        init: function init(e, t, i, s) {
            var l = this;
            this._mIsInited ||
                ((this._mGameId = e),
                c.init(e),
                o.init(),
                a.init(this.syncData),
                r.init(),
                n.init(),
                o.login(function () {
                    l.syncData(), s && s();
                }),
                "function" == typeof t && t(),
                (this._mIsInited = !0)),
                "function" == typeof i && i();
        },
        inited: function inited() {
            return this._mIsInited;
        },
        syncData: function syncData() {
            a.updateUserInfo(info),
                r.updateGoods(info),
                console.log("UtilManger - syncData - info", JSON.stringify(info));
        },
        isShowBtnGoToLobby: function isShowBtnGoToLobby() {
            return this._mGameId === s.GAME_ID.HE_JI;
        },
        registerEvent: function registerEvent(e, t, o) {
            var n = this;
            this._mListener[o]
                ? i.logTrace("UtilManager - registerEvent - registered", o)
                : cc.game.on
                ? ((this._mListener[o] = {}),
                  (this._mListener[o].hideCallback = e),
                  (this._mListener[o].showCallback = t),
                  cc.game.on(
                      cc.game.EVENT_HIDE,
                      function () {
                          i.logTrace("UtilManager - registerEvent - EVENT_HIDE - listener:", o),
                              n._mListener &&
                                  n._mListener[o] &&
                                  n._mListener[o].hideCallback &&
                                  "function" == typeof n._mListener[o].hideCallback &&
                                  (i.logTrace("UtilManager - registerEvent - EVENT_HIDE - hideCallback - listener:", o),
                                  n._mListener[o].hideCallback());
                      },
                      o
                  ),
                  cc.game.on(
                      cc.game.EVENT_SHOW,
                      function () {
                          i.logTrace("UtilManager - registerEvent - EVENT_SHOW - listener:", o),
                              n._mListener &&
                                  n._mListener[o] &&
                                  n._mListener[o].showCallback &&
                                  "function" == typeof n._mListener[o].showCallback &&
                                  (i.logTrace("UtilManager - registerEvent - EVENT_HIDE - showCallback - listener:", o),
                                  n._mListener[o].showCallback());
                      },
                      o
                  ))
                : i.logTrace("UtilManager - registerEvent - not find cc.game.on");
        },
        unregisterEvent: function unregisterEvent(e) {
            this._mListener && this._mListener[e]
                ? cc.game.off
                    ? ((this._mListener[e] = null),
                      cc.game.off(
                          cc.game.EVENT_HIDE,
                          function () {
                              i.logTrace("UtilManager - unregisterEvent - EVENT_HIDE");
                          },
                          e
                      ),
                      cc.game.off(
                          cc.game.EVENT_SHOW,
                          function () {
                              i.logTrace("UtilManager - unregisterEvent - EVENT_SHOW");
                          },
                          e
                      ))
                    : i.logTrace("UtilManager - unregisterEvent - not find cc.game.off")
                : i.logTrace("UtilManager - unregisterEvent - not find this._mListener[listener]");
        },
        registerKeyUp: function registerKeyUp(e) {
            var t = this;
            (o.getChannelId() != o.CHANNEL_ID.NATIVE_ANDROID && o.getChannelId() != o.CHANNEL_ID.NATIVE_IOS) ||
                cc.systemEvent.on(
                    cc.SystemEvent.EventType.KEY_DOWN,
                    function (n) {
                        t._mCanOpenExit &&
                            "function" == typeof e &&
                            e() &&
                            n.keyCode == cc.macro.KEY.back &&
                            o.isExitGame() &&
                            ((t._mCanOpenExit = !1),
                            o.openExitGame(function (e) {
                                e && (o.logout(), cc.director.end()), (t._mCanOpenExit = !0);
                            }));
                    },
                    this
                );
        },
        getLoadingTips: function getLoadingTips() {
            return this._mStrLoadingTips;
        },
        getNextSceneName: function getNextSceneName() {
            return this._mStrNextSceneName;
        },
        setNextSceneName: function setNextSceneName(e) {
            void 0 === e && (e = this.DEFAULT_NEXT_SCENE_NAME), (this._mStrNextSceneName = e);
        },
        setSceneChanged: function setSceneChanged(e) {
            this._mIsSceneChanged = e;
        },
        changeToScene: function changeToScene(e, t, o, r) {
            if (
                (void 0 === o && (o = this.DEFAULT_LOADING_SCENE_NAME),
                void 0 === r && (r = !1),
                i.logTrace("changeToScene: ", e, t, o, this._mIsSceneChanged, r),
                r || !0 === this._mIsSceneChanged)
            ) {
                n.stopAll(),
                    (this._mIsSceneChanged = !1),
                    (this._mStrLoadingTips = e),
                    (this._mStrNextSceneName = null == t || "" === t ? this.DEFAULT_NEXT_SCENE_NAME : t);
                var a = function a() {},
                    s = function (e) {
                        e ? console.log(this.mStrClassTag, e) : cc.director.loadScene(o);
                    }.bind(this);
                try {
                    cc.director.preloadScene(o, a, s);
                } catch (c) {
                    i.logFatal(c),
                        i.logFatal("come back to Lobby"),
                        cc.director.preloadScene(this.DEFAULT_NEXT_SCENE_NAME, a, s);
                }
            } else i.logTrace("Scene is changing.");
        }
    };
t.exports = l;
