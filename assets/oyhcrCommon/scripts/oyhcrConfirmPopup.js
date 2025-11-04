var e = require;
var t = module;
var r = exports;
var _n,
    i =
        (this && this.__extends) ||
        ((_n = function n(e, t) {
            return (_n =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (e, t) {
                        e.__proto__ = t;
                    }) ||
                function (e, t) {
                    for (var r in t) {
                        Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function r() {
                this.constructor = e;
            }
            _n(e, t), (e.prototype = null === t ? Object.create(t) : ((r.prototype = t.prototype), new r()));
        }),
    a =
        (this && this.__decorate) ||
        function (e, t, r, n) {
            var i,
                a = arguments.length,
                o = a < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, r)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                o = Reflect.decorate(e, t, r, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (o = (a < 3 ? i(o) : a > 3 ? i(t, r, o) : i(t, r)) || o);
                }
            return a > 3 && o && Object.defineProperty(t, r, o), o;
        };
Object.defineProperty(r, "__esModule", {value: !0});
var o = e("PopupBase"),
    s = cc._decorator,
    c = s.ccclass,
    u = s.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.titleLabel = null), (t.contentLabel = null), (t.confirmBtn = null), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                this.registerEvent();
            }),
            (t.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (t.prototype.registerEvent = function () {
                this.confirmBtn.on(cc.Node.EventType.TOUCH_END, this.onConfirmBtnClick, this);
            }),
            (t.prototype.unregisterEvent = function () {
                this.confirmBtn.targetOff(this);
            }),
            (t.prototype.init = function () {}),
            (t.prototype.updateDisplay = function (e) {
                (this.titleLabel.string = e.title), (this.contentLabel.string = e.content);
            }),
            (t.prototype.onConfirmBtnClick = function () {
                this.options.confirmCallback && this.options.confirmCallback(), this.hide();
            }),
            a([u(cc.Label)], t.prototype, "titleLabel", void 0),
            a([u(cc.Label)], t.prototype, "contentLabel", void 0),
            a([u(cc.Node)], t.prototype, "confirmBtn", void 0),
            a([c], t)
        );
    })(o.default);
r.default = l;
