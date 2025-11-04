var t = require;
var e = module;
var o = exports;
var _n9,
    i =
        (this && this.__extends) ||
        ((_n9 = function n(t, e) {
            return (_n9 =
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
            _n9(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
Object.defineProperty(o, "__esModule", {value: !0}), (o.DIRECTION = o.GAME_EVENT_TYPE = void 0);
var r = t("oyhcrGameDefine");
(function (t) {
    (t[(t.TOUCH = 0)] = "TOUCH"), (t[(t.DRAG = 1)] = "DRAG"), (t[(t.ZOOM = 2)] = "ZOOM");
})(o.GAME_EVENT_TYPE || (o.GAME_EVENT_TYPE = {})),
    (o.DIRECTION = cc.Enum({ANY: 1, UP: 2, DOWN: 3, LEFT: 4, RIGHT: 5, HORIZONTAL: 6, VERTICAL: 7}));
var s = cc._decorator,
    a = s.ccclass,
    p = s.property,
    h = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.priority = 0),
                (e.spineTips = null),
                (e.nodeArrShow = []),
                (e.nodeArrHide = []),
                (e.isAnswer = !1),
                (e.m_isComplete = !1),
                (e.m_noGuide = !1),
                (e.m_lvMainScript = null),
                e
            );
        }
        return (
            i(e, t),
            (e.prototype.onLoad = function () {
                this.registerEvent(), this.initData(), this.initView(), o.DIRECTION;
            }),
            (e.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (e.prototype.registerEvent = function () {
                this.registerTouchEvent();
            }),
            (e.prototype.unregisterEvent = function () {
                this.unRegisterTouchEvent();
            }),
            (e.prototype.registerTouchEvent = function () {
                this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStartCallback, this),
                    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoveCallback, this),
                    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEndCallback, this),
                    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancelCallback, this);
            }),
            (e.prototype.unRegisterTouchEvent = function () {
                this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchStartCallback, this),
                    this.node.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoveCallback, this),
                    this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchEndCallback, this),
                    this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancelCallback, this);
            }),
            (e.prototype.initData = function () {
                this.m_lvMainScript = this.node.parent.getComponent("oyhcrGameLvBase");
            }),
            (e.prototype.initView = function () {}),
            (e.prototype.onTouchStartCallback = function () {}),
            (e.prototype.onTouchMoveCallback = function () {}),
            (e.prototype.onTouchEndCallback = function () {}),
            (e.prototype.onTouchCancelCallback = function () {}),
            (e.prototype.getCompleteState = function () {
                return this.m_isComplete;
            }),
            (e.prototype.complete = function () {
                this.m_isComplete ||
                    ((this.m_isComplete = !0),
                    r.GameInfo.gameEventStep++,
                    this.showEventEndView(),
                    this.updateGuideState(),
                    this.checkPass());
            }),
            (e.prototype.unDo = function () {
                this.m_isComplete &&
                    ((this.m_isComplete = !1),
                    r.GameInfo.gameEventStep--,
                    this.showEventEndView(!0),
                    this.updateGuideState());
            }),
            (e.prototype.checkPass = function () {
                this.m_lvMainScript && this.m_lvMainScript.checkPass();
            }),
            (e.prototype.getGuideState = function () {
                return this.m_noGuide;
            }),
            (e.prototype.updateGuideState = function () {
                this.m_isComplete ? (this.m_noGuide = !0) : (this.m_noGuide = !1);
            }),
            (e.prototype.showGuide = function () {
                this.spineTips.node.active = !0;
            }),
            (e.prototype.hideGuide = function () {
                this.spineTips.node.active = !1;
            }),
            (e.prototype.checkCanShowGuide = function () {
                this.m_lvMainScript && this.m_lvMainScript.getGuideState() && (this.hideGuide(), this.showNextGuide());
            }),
            (e.prototype.showNextGuide = function () {
                this.m_lvMainScript && this.m_lvMainScript.showGuide();
            }),
            (e.prototype.hideAllGuide = function () {
                this.m_lvMainScript && this.m_lvMainScript.hideAllGuide();
            }),
            (e.prototype.showEventEndView = function (t) {
                void 0 === t && (t = !1),
                    this.nodeArrShow.forEach(function (e) {
                        e && (e.active = !t);
                    }),
                    this.nodeArrHide.forEach(function (e) {
                        e && (e.active = t);
                    });
            }),
            (e.prototype.checkAnswer = function () {}),
            (e.prototype.checkIsCurStep = function () {
                return (
                    !this.m_lvMainScript ||
                    !this.m_lvMainScript.isOrder ||
                    !this.isAnswer ||
                    this.priority == r.GameInfo.gameEventStep
                );
            }),
            c(
                [p({tooltip: "事件步骤优先级(第几步)，关卡配置参数isOrder为false时此配置失效"})],
                e.prototype,
                "priority",
                void 0
            ),
            c([p({type: sp.Skeleton, tooltip: "提示动画节点"})], e.prototype, "spineTips", void 0),
            c([p([cc.Node])], e.prototype, "nodeArrShow", void 0),
            c([p([cc.Node])], e.prototype, "nodeArrHide", void 0),
            c([p({tooltip: "是否是答案"})], e.prototype, "isAnswer", void 0),
            c([a], e)
        );
    })(cc.Component);
o.default = h;
