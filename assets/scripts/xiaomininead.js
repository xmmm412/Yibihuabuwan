var e = require;
var t = module;
var o = exports;
var _n28,
    i =
        (this && this.__extends) ||
        ((_n28 = function n(e, t) {
            return (_n28 =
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
            _n28(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = e("PlaformConfig"),
    s = e("Core"),
    c = e("xiaomiModule"),
    l = cc._decorator,
    u = l.ccclass,
    f = l.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.more_btn = null), (t._is_move = !1), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.MiQuickGame
                    ? ((this.node.active = !0),
                      this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
                      this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoved, this),
                      this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
                      this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this))
                    : (this.node.active = !1);
            }),
            (t.prototype.onTouchStart = function () {
                this._is_move = !1;
            }),
            (t.prototype.onTouchMoved = function (e) {
                var t = e.getDelta();
                (this._is_move = !0), (this.node.x = this.node.x + t.x), (this.node.y = this.node.y + t.y);
            }),
            (t.prototype.onTouchEnd = function () {
                this.onGameClickd(), (this._is_move = !1);
            }),
            (t.prototype.onTouchCancel = function () {
                this._is_move = !1;
            }),
            (t.prototype.onGameClickd = function () {
                console.log(this._is_move, "this._is_movethis._is_move"), this._is_move || c.Native_ReNineAd.openAd();
            }),
            (t.prototype.start = function () {}),
            r([f(cc.Node)], t.prototype, "more_btn", void 0),
            r([u], t)
        );
    })(cc.Component);
o.default = d;
