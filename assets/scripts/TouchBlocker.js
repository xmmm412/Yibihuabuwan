var e = require;
var t = module;
var o = exports;
var _n6,
    i =
        (this && this.__extends) ||
        ((_n6 = function n(e, t) {
            return (_n6 =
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
            _n6(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                r = arguments.length,
                a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = cc._decorator,
    s = a.ccclass,
    c = a.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.target = null),
                (t.newGuideNode = null),
                (t.isBlockAll = !1),
                (t.isPassAll = !1),
                (t.m_newGuideScript = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                this.registerEvent(), (this.m_newGuideScript = this.newGuideNode.getComponent("oyhcrNewGuide"));
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (t.prototype.registerEvent = function () {
                this.node.on(cc.Node.EventType.TOUCH_START, this.onEventTouchStart, this),
                    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onEventTouchMove, this),
                    this.node.on(cc.Node.EventType.TOUCH_END, this.onEventTouchEnd, this),
                    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onEventTouchEnd, this),
                    this.setSwallowTouches(!1);
            }),
            (t.prototype.unregisterEvent = function () {
                this.node.targetOff(this);
            }),
            (t.prototype.onEventTouchStart = function (e) {
                this.isPassAll ||
                    (!this.isBlockAll && this.target && this.target.getBoundingBoxToWorld().contains(e.getLocation())
                        ? this.m_newGuideScript.m_onTouchStartCallback && this.m_newGuideScript.m_onTouchStartCallback()
                        : e.stopPropagationImmediate());
            }),
            (t.prototype.onEventTouchMove = function (e) {
                this.isPassAll ||
                    (!this.isBlockAll &&
                        this.target &&
                        this.target.getBoundingBoxToWorld().contains(e.getLocation())) ||
                    e.stopPropagationImmediate();
            }),
            (t.prototype.onEventTouchEnd = function (e) {
                this.isPassAll ||
                    (!this.isBlockAll && this.target && this.target.getBoundingBoxToWorld().contains(e.getLocation())
                        ? (this.m_newGuideScript.m_onTouchEndCallback && this.m_newGuideScript.m_onTouchEndCallback(),
                          this.m_newGuideScript.removeNewGuide())
                        : e.stopPropagationImmediate());
            }),
            (t.prototype.blockAll = function () {
                (this.isBlockAll = !0), (this.isPassAll = !1);
            }),
            (t.prototype.passAll = function () {
                (this.isPassAll = !0), (this.isBlockAll = !1);
            }),
            (t.prototype.setTarget = function (e) {
                (this.target = e), (this.isBlockAll = !1), (this.isPassAll = !1);
            }),
            (t.prototype.setSwallowTouches = function (e) {
                this.node._touchListener.setSwallowTouches(e);
            }),
            r([c({type: cc.Node})], t.prototype, "target", void 0),
            r([c(cc.Node)], t.prototype, "newGuideNode", void 0),
            r([s], t)
        );
    })(cc.Component);
o.default = l;
