var e = require;
var t = module;
var o = exports;
var _n13,
    i =
        (this && this.__extends) ||
        ((_n13 = function n(e, t) {
            return (_n13 =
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
            _n13(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = cc._decorator.ccclass,
    s = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t._touchID = null), t;
        }
        return (
            i(t, e),
            (t.prototype._touchStart = function (e) {
                null !== this._touchID ? e.stopPropagation() : (this._touchID = e.getID());
            }),
            (t.prototype._touchMove = function (e) {
                this._touchID !== e.getID() && e.stopPropagation();
            }),
            (t.prototype._touchEnd = function (e) {
                this._touchID !== e.getID() ? e.stopPropagation() : e.simulate || (this._touchID = null);
            }),
            (t.prototype.onEnable = function () {
                this.node.on(cc.Node.EventType.TOUCH_START, this._touchStart, this, !0),
                    this.node.on(cc.Node.EventType.TOUCH_MOVE, this._touchMove, this, !0),
                    this.node.on(cc.Node.EventType.TOUCH_END, this._touchEnd, this, !0),
                    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this._touchEnd, this, !0);
            }),
            (t.prototype.onDisable = function () {
                this.node.off(cc.Node.EventType.TOUCH_START, this._touchStart, this, !0),
                    this.node.off(cc.Node.EventType.TOUCH_MOVE, this._touchMove, this, !0),
                    this.node.off(cc.Node.EventType.TOUCH_END, this._touchEnd, this, !0),
                    this.node.off(cc.Node.EventType.TOUCH_CANCEL, this._touchEnd, this, !0);
            }),
            r([a], t)
        );
    })(cc.Component);
o.default = s;
