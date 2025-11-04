var t = require;
var e = module;
var o = exports;
var _n7,
    i =
        (this && this.__extends) ||
        ((_n7 = function n(t, e) {
            return (_n7 =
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
            _n7(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
var r = t("OyhcrCore"),
    s = t("oyhcrGameDefine"),
    a = t("oyhcrGameEventBase"),
    p = cc._decorator,
    h = p.ccclass,
    l = p.property,
    u = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.inverted = !1),
                (e.onEvent = new cc.Component.EventHandler()),
                (e.m_nodeLine = null),
                (e.m_touchDirection = a.DIRECTION.VERTICAL),
                (e.m_touchPoints = []),
                (e.m_touchTimer = 0),
                (e._firstTouchPoint = null),
                (e.m_isChangeScale = !1),
                e
            );
        }
        return (
            i(e, t),
            (e.prototype.initData = function () {
                t.prototype.initData.call(this);
            }),
            (e.prototype.onTouchStartCallback = function (t) {
                if (!s.GameInfo.isGameOver) {
                    var e = t.getLocation();
                    (this.m_touchPoints = []),
                        (this._firstTouchPoint = e),
                        this.m_touchPoints.push(e),
                        (this.m_touchTimer = Date.now());
                }
            }),
            (e.prototype.onTouchMoveCallback = function (t) {
                if (!s.GameInfo.isGameOver) {
                    var e = t.getLocation();
                    if (
                        (this.m_touchDirection == a.DIRECTION.VERTICAL &&
                            Math.abs(e.y - this._firstTouchPoint.y) >= 80 &&
                            (this.m_isChangeScale = !0),
                        this.m_touchDirection == a.DIRECTION.HORIZONTAL &&
                            Math.abs(e.x - this._firstTouchPoint.x) >= 80 &&
                            (this.m_isChangeScale = !0),
                        this.m_isChangeScale)
                    ) {
                        var o = Date.now();
                        o - this.m_touchTimer >= 100 && ((this.m_touchTimer = o), this.m_touchPoints.push(e));
                    }
                }
            }),
            (e.prototype.onTouchEndCallback = function (t) {
                if (!s.GameInfo.isGameOver)
                    if (this.checkIsCurStep() && this.m_isChangeScale) {
                        var e = t.getLocation();
                        this.m_touchPoints.push(e), this.checkAnswer();
                    } else cc.log("前置未完成");
            }),
            (e.prototype.onTouchCancelCallback = function (t) {
                this.onTouchEndCallback(t);
            }),
            (e.prototype.complete = function () {
                t.prototype.complete.call(this), this.unRegisterTouchEvent();
            }),
            (e.prototype.showGuide = function () {
                t.prototype.showGuide.call(this),
                    this.spineTips.clearTrack(0),
                    this.spineTips.setAnimation(0, "touch2", !0);
                var e = this.m_nodeLine.parent.convertToWorldSpaceAR(this.m_nodeLine.position),
                    o = this.m_nodeLine.parent.convertToNodeSpaceAR(e),
                    n = this.m_nodeLine.parent.convertToNodeSpaceAR(e);
                this.m_touchDirection == a.DIRECTION.VERTICAL
                    ? ((o = o.add(cc.v3(0, 120))), (n = n.add(cc.v3(0, -120))))
                    : ((o = o.add(cc.v3(-120, 0))), (n = n.add(cc.v3(120, 0)))),
                    (this.spineTips.node.position = o);
                var i = this.node.position.sub(n).mag() / 300;
                cc.Tween.stopAllByTarget(this.spineTips.node),
                    cc
                        .tween(this.spineTips.node)
                        .repeatForever(cc.tween().to(i, {position: n}).delay(0.5).to(0, {position: o}))
                        .start();
            }),
            (e.prototype.hideGuide = function () {
                t.prototype.hideGuide.call(this),
                    this.spineTips.clearTracks(),
                    cc.Tween.stopAllByTarget(this.spineTips.node),
                    (this.spineTips.node.parent = this.node);
            }),
            (e.prototype.checkAnswer = function () {
                if (this.isAnswer) {
                    var t = this.m_nodeLine.getBoundingBoxToWorld(),
                        e = cc.v2(t.x, t.y - 0.5 * t.height),
                        o = cc.v2(t.x, t.y + 0.5 * t.height);
                    this.m_touchDirection == a.DIRECTION.VERTICAL &&
                        ((e = cc.v2(t.x - 0.5 * t.width, t.y)), (o = cc.v2(t.x + 0.5 * t.width, t.y)));
                    var n = !1;
                    this.m_touchPoints.length >= 2 && (n = this.checkCross(this.m_touchPoints, e, o)),
                        this.inverted
                            ? n
                                ? cc.log("错误")
                                : (cc.log("下一步"),
                                  (this.node.active = !1),
                                  this.complete(),
                                  this.onEvent && this.onEvent.emit([]),
                                  this.checkCanShowGuide())
                            : n
                            ? (cc.log("下一步"),
                              (this.node.active = !1),
                              this.complete(),
                              this.onEvent && this.onEvent.emit([]),
                              this.checkCanShowGuide())
                            : cc.log("错误");
                } else
                    cc.log("不是需要操作的对象"),
                        r.default.AudioManager.playLocalEffect(OYHCR_BUNDLE_NAMES.COMMON, "audio/error", !1);
            }),
            (e.prototype.checkCross = function (t, e, o) {
                for (var n = t[0], i = 1; i < t.length; i++) {
                    var c = t[i];
                    if (this.checkLineCross(n, c, e, o)) return !0;
                    n = c;
                }
                return !1;
            }),
            (e.prototype.checkLineCross = function (t, e, o, n) {
                return !(
                    d(o.x, n.x) < f(t.x, e.x) ||
                    d(t.x, e.x) < f(o.x, n.x) ||
                    d(o.y, n.y) < f(t.y, e.y) ||
                    d(t.y, e.y) < f(o.y, n.y) ||
                    cc.Vec2.dot(y(t, o, n), y(e, o, n)) > 0 ||
                    cc.Vec2.dot(y(n, t, e), y(o, t, e)) > 0
                );
            }),
            c([l({tooltip: "拖动地点反转"})], e.prototype, "inverted", void 0),
            c(
                [l({type: cc.Component.EventHandler, tooltip: "拖动完成后事件回调，根据关卡情况使用"})],
                e.prototype,
                "onEvent",
                void 0
            ),
            c([l({type: cc.Node, tooltip: "要切断的目标节点"})], e.prototype, "m_nodeLine", void 0),
            c([l({type: a.DIRECTION, tooltip: "垂直切断还是水平切断"})], e.prototype, "m_touchDirection", void 0),
            c([h], e)
        );
    })(a.default);
o.default = u;
var d = function d(t, e) {
        return t > e ? t : e;
    },
    f = function f(t, e) {
        return t < e ? t : e;
    },
    y = function y(t, e, o) {
        var n = cc.v2(),
            i = t.sub(o),
            c = e.sub(o);
        return cc.Vec2.cross(n, i, c), n;
    };
