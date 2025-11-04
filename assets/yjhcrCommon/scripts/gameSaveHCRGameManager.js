var e = require;
var t = module;
var o = exports;
var _i2,
    a =
        (this && this.__extends) ||
        ((_i2 = function i(e, t) {
            return (_i2 =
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
            _i2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    n =
        (this && this.__decorate) ||
        function (e, t, o, i) {
            var a,
                n = arguments.length,
                c = n < 3 ? t : null === i ? (i = Object.getOwnPropertyDescriptor(t, o)) : i;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, i);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (a = e[r]) && (c = (n < 3 ? a(c) : n > 3 ? a(t, o, c) : a(t, o)) || c);
                }
            return n > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("AllGameConfigs"),
    r = e("Core"),
    s = e("gameSaveHCREventManager"),
    l = e("gameSaveHCRGameConfig"),
    d = e("gameSaveHCRGameData"),
    p = e("gameSaveHCRGameUtils"),
    m = e("gameSaveHCRViewControl"),
    f = e("LyConcealAdConfig"),
    u = cc._decorator,
    v = u.ccclass,
    g = u.property,
    h = 0,
    C = 0,
    y = 0,
    _ = 0,
    S = 0,
    L = 0,
    R = 0,
    E = 0,
    A = 0,
    N = !1,
    M = !1,
    G = 0,
    H = !1,
    T = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.graphicsNodes = null),
                (t.lvNode = null),
                (t.timeLabel = null),
                (t.titleLabel = null),
                (t.hintCountLabel = null),
                (t.hintSpNode = null),
                (t.jumpSpNode = null),
                (t.adNativeNode = null),
                (t._safeAreaNodeArray = []),
                (t._isDrawLine = !1),
                (t._lvScript = null),
                (t._time = 0),
                (t.level = 1),
                t
            );
        }
        return (
            a(t, e),
            (t.prototype.onLoad = function () {
                this.registerEvent();
            }),
            (t.prototype.start = function () {
                this.jumpSpNode.active = r.Core.PlatformCtrl.checkIsVideo(f.LyConcealAdConfig.all_video);
            }),
            (t.prototype.gameBegin = function (e) {
                var t = this;
                (e = e > 100 ? 100 : e),
                    this.openLvSplash(),
                    (d.default.IS_GAME_OVER = !1),
                    (this._safeAreaNodeArray = []),
                    this.setPhysicsManagerStatu(!0),
                    (this.level = e),
                    this.updateHintUI(),
                    (this._isDrawLine = !1),
                    (this._time = l.gameSaveHCRGameConfig.txtConfig(e).time),
                    (this.timeLabel.string = ""),
                    (this.titleLabel.string = l.gameSaveHCRGameConfig.txtConfig(e).txt);
                var o = this.titleLabel.node;
                (o.opacity = 0),
                    o.runAction(
                        cc.sequence(
                            cc.delayTime(0.2),
                            cc.callFunc(function () {
                                (o.scale = 0.1), (o.opacity = 255);
                            }),
                            cc.scaleTo(0.2, 1.2),
                            cc.scaleTo(0.1, 1)
                        )
                    ),
                    r.Core.ResLoader.load(
                        c.YJHCR_BUNDLE_NAMES.MAP,
                        "lv_" + e,
                        function (o) {
                            var i = cc.instantiate(o);
                            t.lvNode.addChild(i),
                                (t._lvScript = i.getComponent("gameSaveHCRLv")),
                                t._lvScript || (t._lvScript = i.getComponent("gameSaveHCRLv_" + e));
                        },
                        cc.Prefab
                    );
            }),
            (t.prototype.setPhysicsManagerStatu = function (e) {
                cc.director.getPhysicsManager().enabled = e;
            }),
            (t.prototype.registerEvent = function () {
                this.lvNode.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoved, this),
                    this.lvNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
                    this.lvNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this),
                    s.default.on("nextGame", this.nextLv, this);
            }),
            (t.prototype.openLvSplash = function () {
                (d.default.NOW_ENTER_LV += 1), 3 == d.default.NOW_ENTER_LV && (d.default.NOW_ENTER_LV = 0);
            }),
            (t.prototype.doOverTime = function (e, t) {
                void 0 === e && (e = !0),
                    void 0 === t && (t = !0),
                    e
                        ? ((this.timeLabel.string = l.gameSaveHCRGameConfig.txtConfig(this.level).time),
                          this.schedule(this.overTimeSchedule, 1))
                        : (this.closeTimeSchedule(), (this.timeLabel.string = t ? "d" : "c"), this.addGameEndLayer(t));
            }),
            (t.prototype.closeTimeSchedule = function () {
                cc.director.getScheduler().isScheduled(this.overTimeSchedule, this) &&
                    this.unschedule(this.overTimeSchedule);
            }),
            (t.prototype.overTimeSchedule = function () {
                if (((this._time -= 1), this._time <= 0)) {
                    var e = 1 == this._lvScript.checkGameEndStatu();
                    this.timeLabel.string = e ? "d" : "c";
                    var t = this.timeLabel.node;
                    (t.scale = 0),
                        t.runAction(cc.sequence(cc.scaleTo(0.2, 1.2), cc.scaleTo(0.1, 1))),
                        this.closeTimeSchedule(),
                        this.addGameEndLayer(e);
                } else this.timeLabel.string = this._time + "";
            }),
            (t.prototype.addGameEndLayer = function (e) {
                var t = this;
                (d.default.IS_GAME_OVER = !0), e || p.default.openEffect("fail");
                var o = this;
                setTimeout(
                    function () {
                        t.doGameOverLogic(!1),
                            e
                                ? (t.level == d.default.NOW_LV && d.default.addNowLv(),
                                  t.level++,
                                  m.default.addGameEndLayer(e))
                                : o.gameBegin(o.level);
                    },
                    e ? 1e3 : 2e3
                );
            }),
            (t.prototype.checkGameOver = function () {
                var e = this._lvScript.checkGameEndStatu();
                1 == e ? this.doOverTime(!1, !0) : 2 == e && this.doOverTime(!1, !1);
            }),
            (t.prototype.doGameOverLogic = function (e) {
                void 0 === e && (e = !0),
                    this.closeTimeSchedule(),
                    (this.timeLabel.string = ""),
                    this.lvNode.removeAllChildren(),
                    this.graphicsNodes.removeAllChildren(),
                    (this._lvScript = null),
                    (this._isDrawLine = !1),
                    e && m.default.getManager(m.GAME_STATU.MAIN).setGameStatu(m.GAME_STATU.HOME);
            }),
            (t.prototype.setSafeArea = function (e) {
                if (!(e && e.length <= 0))
                    for (var t = 0; t < e.length; t++) {
                        this._safeAreaNodeArray.push(e[t]);
                    }
            }),
            (t.prototype.doGameAgainLogic = function () {
                var e = this;
                this.doGameOverLogic(!1),
                    setTimeout(function () {
                        e.gameBegin(e.level);
                    }, 10);
            }),
            (t.prototype.updateHintUI = function () {
                var e = d.default.getHintCount();
                e <= 0
                    ? ((this.hintSpNode.active = r.Core.PlatformCtrl.checkIsVideo(f.LyConcealAdConfig.all_video)),
                      (this.hintCountLabel.string = ""))
                    : ((this.hintSpNode.active = !1), (this.hintCountLabel.string = "" + e));
            }),
            (t.prototype.initLineData = function () {
                (h = 0),
                    (C = 0),
                    (y = 0),
                    (_ = 0),
                    (S = 0),
                    (L = 0),
                    (R = 0),
                    (E = 0),
                    (A = 0),
                    (N = !1),
                    (M = !1),
                    (G = 0),
                    (H = !1);
            }),
            (t.prototype.onTouchMoved = function (e) {
                if (!this._isDrawLine) {
                    if (!N && !M) {
                        (M = !0), (G = e.getID()), (N = !1);
                        var t = this.graphicsNodes.convertToNodeSpaceAR(e.getLocation());
                        if (
                            ((h = t.x), (C = t.y), (S = e.getLocationX()), (L = e.getLocationY()), this.testrect(S, L))
                        ) {
                            (A = 0), (N = !0), (y = h), (_ = C), (R = S), (E = L);
                            var o = (c = new cc.Node("newLine")).addComponent(cc.Graphics),
                                i = c.addComponent(cc.RigidBody);
                            c.addComponent("gameSaveHCRLine"),
                                (c.group = l.ELEM_GROUNP.LINE),
                                (i.gravityScale = 0),
                                (i.type = cc.RigidBodyType.Static),
                                this.graphicsNodes.addChild(c),
                                (o.lineWidth = 12),
                                (o.lineCap = cc.Graphics.LineCap.ROUND),
                                o.moveTo(h, C);
                        } else M = !1;
                    }
                    if (
                        N &&
                        G === e.getID() &&
                        ((t = this.graphicsNodes.convertToNodeSpaceAR(e.getLocation())),
                        (h = t.x),
                        (C = t.y),
                        (S = e.getLocationX()),
                        (L = e.getLocationY()),
                        0 !== this.graphicsNodes.childrenCount)
                    ) {
                        H = !1;
                        var a = this.wideRaycast(R, E, S, L),
                            n = this.testrect(S, L);
                        if ((n && a) || !H) {
                            var c,
                                r = Math.sqrt(Math.pow(C - _, 2) + Math.pow(h - y, 2));
                            if (
                                n &&
                                ((c = this.graphicsNodes.getChildByName("newLine"))
                                    .getComponent(cc.Graphics)
                                    .lineTo(h, C),
                                c.getComponent(cc.Graphics).stroke(),
                                c.getComponent(cc.Graphics).moveTo(h, C),
                                10 < r)
                            ) {
                                var s = null;
                                if (r < 13)
                                    ((s = c.addComponent(cc.PhysicsCircleCollider)).offset = cc.v2(h, C)),
                                        (s.radius = 6),
                                        (s.density = 5),
                                        s.apply();
                                else {
                                    for (var d = r / 13, p = 1; p < d; p++) {
                                        ((s = c.addComponent(cc.PhysicsCircleCollider)).offset = cc.v2(
                                            y + (12 * p * (h - y)) / r,
                                            _ + (12 * p * (C - _)) / r
                                        )),
                                            (s.radius = 6),
                                            (s.density = 5),
                                            s.apply();
                                    }
                                    ((s = c.addComponent(cc.PhysicsCircleCollider)).offset = cc.v2(h, C)),
                                        (s.radius = 6),
                                        (s.density = 5),
                                        s.apply();
                                }
                                (y = h),
                                    (_ = C),
                                    (R = S),
                                    (E = L),
                                    (A += r),
                                    c.getComponent("gameSaveHCRLine").points.push(cc.v2(S, E));
                            }
                        }
                    }
                }
            }),
            (t.prototype.onTouchEnd = function (e) {
                var t,
                    o = this.graphicsNodes.getChildByName("newLine");
                if (!o)
                    return this.graphicsNodes.removeAllChildren(), (this._isDrawLine = !1), void this.initLineData();
                if (o.getComponent("gameSaveHCRLine").points.length <= 3)
                    return (
                        r.Core.LyUtils.showToast("画的太短了哦"),
                        this.graphicsNodes.removeAllChildren(),
                        (this._isDrawLine = !1),
                        void this.initLineData()
                    );
                if (!this._isDrawLine) {
                    if (((this._isDrawLine = !0), N && G === e.getID())) {
                        var i = this.graphicsNodes.convertToNodeSpaceAR(e.getLocation());
                        if (
                            ((h = i.x),
                            (C = i.y),
                            0 == A &&
                                (null !== (t = this.graphicsNodes.getChildByName("newLine")) &&
                                    t.getComponent(cc.Graphics).clear(),
                                (M = N = !1)),
                            0 < A && 0 !== this.graphicsNodes.childrenCount)
                        ) {
                            var a = void 0;
                            ((a = this.graphicsNodes.getChildByName("newLine")).getComponent(cc.RigidBody).type =
                                cc.RigidBodyType.Dynamic),
                                (a.getComponent(cc.RigidBody).gravityScale = 3.5),
                                (M = N = !1);
                        }
                    }
                    this._lvScript.setToDynamic(), this._lvScript.doLvSpecialLogic(), this.doOverTime();
                }
            }),
            (t.prototype.onClickHome = function () {
                p.default.openEffect("click"),
                    d.default.IS_GAME_OVER ||
                        (m.default.getManager(m.GAME_STATU.MAIN).setGameStatu(m.GAME_STATU.HOME),
                        this.lvNode.removeAllChildren());
            }),
            (t.prototype.onClickBack = function () {
                p.default.openEffect("click"), d.default.IS_GAME_OVER || this.doGameOverLogic();
            }),
            (t.prototype.onClickAgain = function () {
                p.default.openEffect("click"), d.default.IS_GAME_OVER || this.doGameAgainLogic();
            }),
            (t.prototype.onClickJump = function () {
                if ((p.default.openEffect("click"), !d.default.IS_GAME_OVER)) {
                    var e = this;
                    r.Core.PlatformCtrl.openConcealAd(
                        f.LyConcealAdConfig.all_video,
                        function (t) {
                            t ? e.doOverTime(!1, !0) : r.Core.LyUtils.showToast("看完视频才能获得奖励哦");
                        },
                        function () {
                            r.Core.LyUtils.showToast("暂无广告");
                        }
                    );
                }
            }),
            (t.prototype.nextLv = function () {
                this.level == d.default.NOW_LV && d.default.addNowLv(), this.level++, this.doGameAgainLogic();
            }),
            (t.prototype.onClickHint = function () {
                if ((p.default.openEffect("click"), !d.default.IS_GAME_OVER && !this._lvScript.isUseGuide())) {
                    var e = d.default.getHintCount(),
                        t = this;
                    e > 0
                        ? (d.default.addHintCount(-1), this._lvScript.showGuide(), this.updateHintUI())
                        : r.Core.PlatformCtrl.openConcealAd(
                              f.LyConcealAdConfig.all_video,
                              function (e) {
                                  e ? t._lvScript.showGuide() : r.Core.LyUtils.showToast("看完视频才能获得奖励哦");
                              },
                              function () {
                                  r.Core.LyUtils.showToast("暂无广告");
                              }
                          );
                }
            }),
            (t.prototype.testrect = function (e, t) {
                var o = cc.director.getPhysicsManager();
                return (
                    null == o.testPoint(cc.v2(e - 6, t - 6)) &&
                    null == o.testPoint(cc.v2(e - 6, t + 6)) &&
                    null == o.testPoint(cc.v2(e + 6, t - 6)) &&
                    null == o.testPoint(cc.v2(e + 6, t + 6))
                );
            }),
            (t.prototype.wideRaycast = function (e, t, o, i) {
                var a = cc.director.getPhysicsManager(),
                    n = Math.sqrt(Math.pow(o - e, 2) + Math.pow(i - t, 2)),
                    c = (6 * -(i - t)) / n,
                    r = (6 * (o - e)) / n,
                    s = a.rayCast(cc.v2(e - c, t - r), cc.v2(o - c, i - r), cc.RayCastType.All);
                if (0 < s.length)
                    for (var d = 0; d < s.length; d++) {
                        s[d].collider.node.group != l.ELEM_GROUNP.LINE && (H = !0);
                    }
                var p = a.rayCast(cc.v2(e + c, t + r), cc.v2(o + c, i + r), cc.RayCastType.All);
                if (0 < p.length)
                    for (d = 0; d < p.length; d++) {
                        p[d].collider.node.group != l.ELEM_GROUNP.LINE && (H = !0);
                    }
                return s.length < 1 && p.length < 1;
            }),
            (t.prototype.openExpressAd = function () {}),
            (t.prototype.closeExpressAd = function () {}),
            n([g(cc.Node)], t.prototype, "graphicsNodes", void 0),
            n([g(cc.Node)], t.prototype, "lvNode", void 0),
            n([g(cc.Label)], t.prototype, "timeLabel", void 0),
            n([g(cc.Label)], t.prototype, "titleLabel", void 0),
            n([g(cc.Label)], t.prototype, "hintCountLabel", void 0),
            n([g(cc.Node)], t.prototype, "hintSpNode", void 0),
            n([g(cc.Node)], t.prototype, "jumpSpNode", void 0),
            n([g(cc.Node)], t.prototype, "adNativeNode", void 0),
            n([v], t)
        );
    })(cc.Component);
o.default = T;
