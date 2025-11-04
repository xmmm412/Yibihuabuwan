var e = require;
var t = module;
var o = exports;
var _n3,
    r =
        (this && this.__extends) ||
        ((_n3 = function n(e, t) {
            return (_n3 =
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
            _n3(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var c = cc._decorator,
    l = c.ccclass,
    s = c.property,
    a = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.onEnterScorllViewEvents = []),
                (t.onExitScorllViewEvents = []),
                (t.onPositionChangeEvents = []),
                (t.isShowing = !1),
                t
            );
        }
        return (
            r(t, e),
            (t.prototype.publishOnEnterScrollView = function () {
                0 != this.onEnterScorllViewEvents.length &&
                    this.onEnterScorllViewEvents.forEach(function (e) {
                        e.emit([]);
                    });
            }),
            (t.prototype.publishOnExitScrollView = function () {
                0 != this.onExitScorllViewEvents.length &&
                    this.onExitScorllViewEvents.forEach(function (e) {
                        e.emit([]);
                    });
            }),
            (t.prototype.publishOnPositionChange = function (e, t) {
                0 != this.onPositionChangeEvents.length &&
                    this.onPositionChangeEvents.forEach(function (o) {
                        o.emit([e, t]);
                    });
            }),
            i(
                [s({type: [cc.Component.EventHandler], tooltip: "进入ScrollView时回调"})],
                t.prototype,
                "onEnterScorllViewEvents",
                void 0
            ),
            i(
                [s({type: [cc.Component.EventHandler], tooltip: "离开ScrollView时回调"})],
                t.prototype,
                "onExitScorllViewEvents",
                void 0
            ),
            i(
                [s({type: [cc.Component.EventHandler], tooltip: "进入ScrollView之后，位置发生改变时回调"})],
                t.prototype,
                "onPositionChangeEvents",
                void 0
            ),
            i([l], t)
        );
    })(cc.Component);
o.default = a;
