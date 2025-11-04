var t = require;
var e = module;
var o = exports;
var _n16,
    i =
        (this && this.__extends) ||
        ((_n16 = function n(t, e) {
            return (_n16 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (t, e) {
                        t.__proto__ = e;
                    }) ||
                function (t, e) {
                    for (var o in e) {
                        Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                    }
                })(t, e);
        }),
        function (t, e) {
            function o() {
                this.constructor = t;
            }
            _n16(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (t, e, o, n) {
            var i,
                c = arguments.length,
                r = c < 3 ? e : null === n ? (n = Object.getOwnPropertyDescriptor(e, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                r = Reflect.decorate(t, e, o, n);
            else
                for (var s = t.length - 1; s >= 0; s--) {
                    (i = t[s]) && (r = (c < 3 ? i(r) : c > 3 ? i(e, o, r) : i(e, o)) || r);
                }
            return c > 3 && r && Object.defineProperty(e, o, r), r;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var r = t("Core"),
    s = t("AllGameConfigs"),
    a = t("OyhcrCore"),
    p = t("oyhcrGameDefine"),
    h = t("oyhcrGameView"),
    l = cc._decorator,
    u = l.ccclass,
    d = l.property,
    f = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.nodeMark = null),
                (e.nodeArrResultShow = []),
                (e.nodeArrResultHide = []),
                (e.nodeStepArr = []),
                (e.isOrder = !1),
                (e.passPlaySound = null),
                (e.m_maxStep = 0),
                (e.m_isInGuide = !1),
                e
            );
        }
        var o;
        return (
            i(e, t),
            (o = e),
            (e.prototype.onLoad = function () {
                this.initData(), this.initView();
            }),
            (e.prototype.initData = function () {
                this.m_maxStep = this.nodeStepArr.length;
            }),
            (e.prototype.initView = function () {}),
            (e.prototype.getGuideState = function () {
                return this.m_isInGuide;
            }),
            (e.prototype.showGuide = function () {
                if (((this.m_isInGuide = !0), this.isOrder))
                    (e = this.nodeStepArr[p.GameInfo.gameEventStep]) &&
                        (o = e.getComponent("oyhcrGameEventBase")).showGuide();
                else {
                    if (p.GameInfo.gameEventStep >= this.m_maxStep) return;
                    for (var t = 0; t < this.nodeStepArr.length; t++) {
                        var e, o;
                        if (!(o = (e = this.nodeStepArr[t]).getComponent("oyhcrGameEventBase")).getGuideState()) {
                            o.showGuide();
                            break;
                        }
                    }
                }
            }),
            (e.prototype.hideAllGuide = function () {
                for (var t = 0; t < this.nodeStepArr.length; t++) {
                    this.nodeStepArr[t].getComponent("oyhcrGameEventBase").hideGuide();
                }
            }),
            (e.prototype.showResult = function () {
                (this.nodeMark.active = !1),
                    this.nodeArrResultHide.forEach(function (t) {
                        t && (t.active = !1);
                    }),
                    this.nodeArrResultShow.forEach(function (t) {
                        t && (t.active = !0);
                    }),
                    this.scheduleOnce(this.showResultPanel, 1),
                    this.passPlaySound && a.default.AudioManager.playEffect(this.passPlaySound, !1);
            }),
            (e.prototype.checkPass = function () {
                p.GameInfo.isGameOver
                    ? cc.log("游戏已结束")
                    : p.GameInfo.gameEventStep >= this.m_maxStep &&
                      ((this.nodeMark.active = !0),
                      (p.GameInfo.isGameOver = !0),
                      this.nodeMark.setContentSize(cc.size(200, 160)),
                      cc.tween(this.nodeMark).to(0.5, {scale: 1.5}).to(0.2, {scale: 1}).start(),
                      a.default.AudioManager.playLocalEffect(s.OYHCR_BUNDLE_NAMES.COMMON, "audio/correct", !1),
                      this.scheduleOnce(this.showResult, 1),
                      this.playWinSpAnimation(),
                      a.default.EventManager.emit("GameView_gameEnd"));
            }),
            (e.prototype.showResultPanel = function () {
                cc.find("Canvas/viewContent").getComponent(h.default).lvIsVideoShowAd,
                    a.default.PopupManager.showNormalPrefab(p.PrefabPath.GAME_RESULT, null, {
                        mode: a.default.PopupCacheMode.Normal,
                        assetBundelName: s.OYHCR_BUNDLE_NAMES.RESULT
                    });
            }),
            (e.prototype.loadWinSpAni = function (t) {
                r.Core.ResLoader.load(
                    s.OYHCR_BUNDLE_NAMES.RESULT,
                    "prefab/WinSpAnimation",
                    function (e) {
                        if (e) {
                            var n = cc.instantiate(e);
                            (n.parent = cc.find("Canvas").parent),
                                (n.position = cc.v3(cc.winSize.width / 2, cc.winSize.height / 2)),
                                (n.active = !1),
                                cc.game.addPersistRootNode(n),
                                (o.winspAniNode = n),
                                t && t();
                        }
                    },
                    cc.Prefab
                );
            }),
            (e.prototype.playWinSpAnimation = function () {
                var t = this;
                if (o.winspAniNode) {
                    o.winspAniNode.active = !0;
                    for (var e = o.winspAniNode.getComponentsInChildren(sp.Skeleton), n = 0; n < e.length; n++) {
                        e[n].setAnimation(0, "caidai", !1);
                    }
                    this.scheduleOnce(function () {
                        o.winspAniNode.active = !1;
                    }, 3.2);
                } else
                    this.loadWinSpAni(function () {
                        t.playWinSpAnimation();
                    });
            }),
            (e.winspAniNode = null),
            c([d(cc.Node)], e.prototype, "nodeMark", void 0),
            c(
                [d({type: [cc.Node], tooltip: "操作完所有步骤还需显示的节点数组"})],
                e.prototype,
                "nodeArrResultShow",
                void 0
            ),
            c(
                [d({type: [cc.Node], tooltip: "操作完所有步骤还需隐藏的节点数组"})],
                e.prototype,
                "nodeArrResultHide",
                void 0
            ),
            c([d({type: [cc.Node], tooltip: "步骤节点数组"})], e.prototype, "nodeStepArr", void 0),
            c([d({tooltip: "是否按顺序点击，多个步骤时有效"})], e.prototype, "isOrder", void 0),
            c([d({type: cc.AudioClip, tooltip: "通关播放的音效"})], e.prototype, "passPlaySound", void 0),
            (o = c([u], e))
        );
    })(cc.Component);
o.default = f;
