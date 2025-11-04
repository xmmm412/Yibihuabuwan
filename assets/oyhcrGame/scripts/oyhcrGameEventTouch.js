var t = require;
var e = module;
var o = exports;
var _n12,
    i =
        (this && this.__extends) ||
        ((_n12 = function n(t, e) {
            return (_n12 =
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
            _n12(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
var r,
    s = t("oyhcrGameDefine"),
    a = t("oyhcrGameEventBase");
(function (t) {
    (t[(t.NONE = 0)] = "NONE"),
        (t[(t.TOGGLE = 1)] = "TOGGLE"),
        (t[(t.BUTTON = 2)] = "BUTTON"),
        (t[(t.EVENT = 3)] = "EVENT"),
        (t[(t.SLIDE = 4)] = "SLIDE");
})(r || (r = {}));
var p = cc._decorator,
    h = p.ccclass,
    l = p.property,
    u = cc.color(255, 255, 255),
    d = cc.color(125, 125, 125),
    f = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e._gameEventType = r.NONE),
                (e.nodeToggleOn = null),
                (e.nodeToggleOff = null),
                (e.isTouchGray = !1),
                (e.isEventFirst = !1),
                (e.showNodeAfterEvent = !1),
                (e.onTouchEvent = new cc.Component.EventHandler()),
                (e.isSlided = !1),
                e
            );
        }
        return (
            i(e, t),
            Object.defineProperty(e.prototype, "gameEventType", {
                get: function get() {
                    return this._gameEventType;
                },
                set: function set(t) {
                    this._gameEventType = t;
                },
                enumerable: !1,
                configurable: !0
            }),
            (e.prototype.initData = function () {
                t.prototype.initData.call(this);
            }),
            (e.prototype.initView = function () {
                switch (this.gameEventType) {
                    case r.TOGGLE:
                        (this.nodeToggleOn.active = this.m_isComplete),
                            (this.nodeToggleOff.active = !this.m_isComplete);
                }
            }),
            (e.prototype.onTouchStartCallback = function () {
                if (s.GameInfo.isGameOver) return !1;
                this.isTouchGray && (this.node.color = d), (this.isSlided = !1);
            }),
            (e.prototype.onTouchMoveCallback = function (t) {
                if (this.gameEventType == r.SLIDE && !this.isSlided) {
                    var e = t.touch.getStartLocation();
                    t.touch.getLocation().sub(e).magSqr() > 2500 && (this.isSlided = !0);
                }
            }),
            (e.prototype.onTouchEndCallback = function (t) {
                var e = this;
                if (!s.GameInfo.isGameOver)
                    switch ((this.isTouchGray && (this.node.color = u), this.gameEventType)) {
                        case r.TOGGLE:
                            this.checkAnswer(),
                                (this.nodeToggleOn.active = this.m_isComplete),
                                (this.nodeToggleOff.active = !this.m_isComplete);
                            break;
                        case r.BUTTON:
                            this.checkIsCurStep() && (this.checkAnswer(), this.unRegisterTouchEvent());
                            break;
                        case r.EVENT:
                            this.checkIsCurStep() &&
                                (this.unRegisterTouchEvent(),
                                this.isEventFirst
                                    ? (this.hideGuide(),
                                      this.showNodeAfterEvent
                                          ? this.onTouchEvent &&
                                            this.onTouchEvent.emit([
                                                t,
                                                function () {
                                                    e.checkAnswer();
                                                }
                                            ])
                                          : (this.showEventEndView(),
                                            this.onTouchEvent &&
                                                this.onTouchEvent.emit([
                                                    t,
                                                    function () {
                                                        e.checkAnswer();
                                                    }
                                                ])))
                                    : (this.checkAnswer(), this.onTouchEvent && this.onTouchEvent.emit([t])));
                            break;
                        case r.SLIDE:
                            this.checkIsCurStep() && this.isSlided && (this.checkAnswer(), this.unRegisterTouchEvent()),
                                (this.isSlided = !1);
                    }
            }),
            (e.prototype.onTouchCancelCallback = function () {
                this.isTouchGray && (this.node.color = u),
                    this.gameEventType == r.SLIDE &&
                        this.isSlided &&
                        (this.checkIsCurStep() && (this.checkAnswer(), this.unRegisterTouchEvent()),
                        (this.isSlided = !1));
            }),
            (e.prototype.showGuide = function () {
                t.prototype.showGuide.call(this),
                    this.spineTips.clearTrack(0),
                    this.spineTips.setAnimation(0, "touch", !0);
            }),
            (e.prototype.hideGuide = function () {
                t.prototype.hideGuide.call(this), this.spineTips.clearTracks();
            }),
            (e.prototype.checkAnswer = function () {
                this.isAnswer
                    ? (this.gameEventType == r.TOGGLE
                          ? (this.hideAllGuide(), this.m_isComplete ? this.unDo() : this.complete())
                          : this.complete(),
                      this.checkCanShowGuide())
                    : this.gameEventType == r.TOGGLE && (this.m_isComplete = !this.m_isComplete);
            }),
            c([l({type: cc.Enum(r), tooltip: "游戏点击事件类型"})], e.prototype, "_gameEventType", void 0),
            c([l({type: cc.Enum(r), tooltip: "游戏点击事件类型"})], e.prototype, "gameEventType", null),
            c(
                [
                    l({
                        type: cc.Node,
                        visible: function visible() {
                            return this._gameEventType == r.TOGGLE;
                        }
                    })
                ],
                e.prototype,
                "nodeToggleOn",
                void 0
            ),
            c(
                [
                    l({
                        type: cc.Node,
                        visible: function visible() {
                            return this._gameEventType == r.TOGGLE;
                        }
                    })
                ],
                e.prototype,
                "nodeToggleOff",
                void 0
            ),
            c([l({tooltip: "点击时置灰"})], e.prototype, "isTouchGray", void 0),
            c(
                [
                    l({
                        visible: function visible() {
                            return this._gameEventType == r.EVENT;
                        },
                        tooltip: "是否先触发事件"
                    })
                ],
                e.prototype,
                "isEventFirst",
                void 0
            ),
            c(
                [
                    l({
                        visible: function visible() {
                            return this._gameEventType == r.EVENT;
                        },
                        tooltip: "在事件结束后显示/隐藏节点"
                    })
                ],
                e.prototype,
                "showNodeAfterEvent",
                void 0
            ),
            c(
                [
                    l({
                        type: cc.Component.EventHandler,
                        visible: function visible() {
                            return this._gameEventType == r.EVENT;
                        },
                        tooltip: "触摸事件回调，touchEnd 触发"
                    })
                ],
                e.prototype,
                "onTouchEvent",
                void 0
            ),
            c([h], e)
        );
    })(a.default);
o.default = f;
