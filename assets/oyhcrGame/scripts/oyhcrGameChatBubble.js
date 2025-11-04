var t = require;
var e = module;
var o = exports;
var _n8,
    i =
        (this && this.__extends) ||
        ((_n8 = function n(t, e) {
            return (_n8 =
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
            _n8(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
var r = cc._decorator,
    s = r.ccclass,
    a = r.property,
    p = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (e.nodeChatBubble = null), e;
        }
        return (
            i(e, t),
            (e.prototype.onLoad = function () {
                (this.nodeChatBubble.active = !1), this.registerEvent();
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
            (e.prototype.onTouchStartCallback = function () {}),
            (e.prototype.onTouchMoveCallback = function () {}),
            (e.prototype.onTouchEndCallback = function () {
                this.nodeChatBubble.active = !0;
            }),
            (e.prototype.onTouchCancelCallback = function () {}),
            c([a(cc.Node)], e.prototype, "nodeChatBubble", void 0),
            c([s], e)
        );
    })(cc.Component);
o.default = p;
