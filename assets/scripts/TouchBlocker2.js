var e = require;
var t = module;
var o = exports;
var _n5,
    i =
        (this && this.__extends) ||
        ((_n5 = function n(e, t) {
            return (_n5 =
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
            _n5(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
            return (t.allowList = []), (t.blocked = !1), (t.persist = !1), t;
        }
        var o;
        return (
            i(t, e),
            (o = t),
            (t.prototype.onLoad = function () {
                this.init(), this.registerEvent();
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent(), (o.instance = null);
            }),
            (t.prototype.init = function () {
                this.persist &&
                    (this.node.setParent(cc.Canvas.instance.node),
                    this.node.setSiblingIndex(cc.macro.MAX_ZINDEX),
                    cc.game.addPersistRootNode(this.node)),
                    (o.instance = this);
            }),
            (t.prototype.registerEvent = function () {
                this.node.on(cc.Node.EventType.TOUCH_START, this.onEvent, this),
                    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onEvent, this),
                    this.node.on(cc.Node.EventType.TOUCH_END, this.onEvent, this),
                    this.setSwallowTouches(!1);
            }),
            (t.prototype.unregisterEvent = function () {
                this.node.targetOff(this);
            }),
            (t.prototype.onEvent = function (e) {
                this.blocked && !this.clickOnAnyTarget(e.getLocation()) && e.stopPropagationImmediate();
            }),
            (t.prototype.clickOnAnyTarget = function (e) {
                for (var t = 0; t < this.allowList.length; t++) {
                    if (this.allowList[t].getBoundingBoxToWorld().contains(e)) return !0;
                }
                return !1;
            }),
            (t.prototype.setSwallowTouches = function (e) {
                this.node._touchListener.setSwallowTouches(e);
            }),
            (t.addTargets = function (e) {
                var t;
                Array.isArray(e) ? (t = this.instance.allowList).push.apply(t, e) : this.instance.allowList.push(e);
            }),
            (t.setTarget = function (e) {
                this.clearTargets(), this.instance.allowList.push(e);
            }),
            (t.clearTargets = function () {
                this.instance.allowList.length = 0;
            }),
            (t.on = function () {
                this.instance.blocked = !0;
            }),
            (t.off = function () {
                this.instance.blocked = !1;
            }),
            (t.instance = null),
            r([c({type: [cc.Node]})], t.prototype, "allowList", void 0),
            r([c({})], t.prototype, "blocked", void 0),
            r([c({})], t.prototype, "persist", void 0),
            (o = r([s], t))
        );
    })(cc.Component);
o.default = l;
