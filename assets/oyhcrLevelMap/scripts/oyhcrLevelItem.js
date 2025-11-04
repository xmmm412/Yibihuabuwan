var e = require;
var t = module;
var o = exports;
var _n,
    r =
        (this && this.__extends) ||
        ((_n = function n(e, t) {
            return (_n =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (e, t) {
                        e.__proto__ = t;
                    }) ||
                function (e, t) {
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function o() {
                this.constructor = e;
            }
            _n(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var r,
                i = arguments.length,
                c = i < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, n);
            else
                for (var l = e.length - 1; l >= 0; l--) {
                    (r = e[l]) && (c = (i < 3 ? r(c) : i > 3 ? r(t, o, c) : r(t, o)) || c);
                }
            return i > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("OyhcrCore"),
    l = e("oyhcrGameDefine"),
    s = e("OyhcrUserInfo"),
    a = e("Core"),
    u = e("LyConcealAdConfig"),
    p = cc._decorator,
    f = p.ccclass,
    h = p.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.nodeLock = null),
                (t.lbLevelNum = null),
                (t.nodeMark = null),
                (t.clickAudio = null),
                (t.m_nodeCurlBG = null),
                (t.m_index = 0),
                (t.isChallenge = !1),
                t
            );
        }
        return (
            r(t, e),
            (t.prototype.onLoad = function () {
                this.node.opacity = 0;
            }),
            (t.prototype.onDestroy = function () {
                a.Core.ResLoader.releaseRes(this);
            }),
            (t.prototype.init = function (e) {
                e <= 20 && (this.node.opacity = 255), (this.m_index = e), (this.lbLevelNum.string = "" + e);
                var t = !1,
                    o = !1;
                (this.m_nodeCurlBG.active = e == s.default.CUR_LEVEL),
                    e < s.default.CUR_LEVEL
                        ? ((t = !0), (o = !1), (this.nodeMark.active = !0))
                        : e == s.default.CUR_LEVEL
                        ? ((t = !0), (o = !1), (this.nodeMark.active = !1))
                        : ((o = !0), (this.nodeMark.active = !1)),
                    (this.nodeLock.active = o),
                    (this.lbLevelNum.node.active = t);
                var n = this.node.getChildByName("challengeVideo"),
                    r = this.node.getChildByName("challengeSign");
                if (((n.active = !1), (r.active = !1), e < s.default.CUR_LEVEL)) {
                    var i = s.default.judgeChellengeLevel(e),
                        c = s.default.checkChellengeLevelPlayed(e);
                    (this.isChallenge = i),
                        i &&
                            ((r.active = i),
                            (this.nodeLock.active = !c),
                            c
                                ? ((t = !0), (o = !1), (this.nodeMark.active = !0))
                                : ((t = !1), (o = !0), (this.nodeMark.active = !1), (n.active = !0)),
                            (this.lbLevelNum.node.active = t));
                }
            }),
            (t.prototype.togo = function () {
                (s.default.CUR_SELECT_LEVEL = this.m_index),
                    (s.default.CUR_SHOW_LEVEL = this.m_index),
                    c.default.EventManager.emit("LevelMap_closeView"),
                    l.GameInfo.CurrentSceneName == l.GameSceneNames.Game
                        ? (c.default.EventManager.emit("GameResult_closeView"),
                          c.default.EventManager.emit("GameView_GameRestart"))
                        : c.default.EventManager.emit("homeView_startGame");
            }),
            (t.prototype.onClickItem = function () {
                var e = this;
                c.default.AudioManager.playEffect(this.clickAudio),
                    s.default.CUR_LEVEL < this.m_index
                        ? c.default.PopupManager.showPrompt({content: "暂未解锁！"})
                        : this.isChallenge && 0 == s.default.checkChellengeLevelPlayed(this.m_index)
                        ? a.Core.PlatformCtrl.openConcealAd(
                              u.LyConcealAdConfig.all_video,
                              function (t) {
                                  t
                                      ? (s.default.entryChellengelevel(e.m_index), e.togo())
                                      : a.Core.LyUtils.showToast("观看完视频才能获得奖励");
                              },
                              function () {
                                  a.Core.LyUtils.showToast("暂无广告");
                              }
                          )
                        : this.togo();
            }),
            (t.prototype._releaseLoadRes = function () {
                a.Core.ResLoader.releaseRes(this);
            }),
            (t.prototype.onEnterSrcollView = function () {
                this.node.opacity = 255;
            }),
            (t.prototype.onExitScrollView = function () {
                this.node.opacity = 0;
            }),
            (t.prototype.onPositionChange = function () {}),
            i([h(cc.Node)], t.prototype, "nodeLock", void 0),
            i([h(cc.Label)], t.prototype, "lbLevelNum", void 0),
            i([h(cc.Node)], t.prototype, "nodeMark", void 0),
            i([h(cc.AudioClip)], t.prototype, "clickAudio", void 0),
            i([h(cc.Node)], t.prototype, "m_nodeCurlBG", void 0),
            i([f], t)
        );
    })(cc.Component);
o.default = d;
