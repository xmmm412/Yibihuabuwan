var e = require;
var t = module;
var o = exports;
var _n14,
    i =
        (this && this.__extends) ||
        ((_n14 = function n(e, t) {
            return (_n14 =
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
            _n14(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    c = cc._decorator,
    l = c.ccclass,
    u = c.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.adSprite = null),
                (t.Ad_string = null),
                (t.Ad_desc = null),
                (t.Maskbg = null),
                (t._adid = ""),
                (t._isinit = !1),
                (t._openAdCallback = null),
                (t._closeAdCallback = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                this.node.opacity = 0;
            }),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                this.updateUI();
            }),
            (t.prototype.onDisable = function () {
                (this._openAdCallback = null), (this._closeAdCallback = null);
            }),
            (t.prototype.init = function (e, t) {
                (this._openAdCallback = e), (this._closeAdCallback = t);
            }),
            (t.prototype.updateUI = function () {
                var e = s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.OppoQuickGame;
                (this._isinit = !1), e || (this.node.active = !1);
            }),
            (t.prototype.InitAdData = function () {}),
            (t.prototype.onClickNode = function () {}),
            (t.prototype.onClickBtn = function () {}),
            (t.prototype.onClickExit = function () {}),
            (t.prototype.onColse = function () {}),
            r([u(cc.Sprite)], t.prototype, "adSprite", void 0),
            r([u(cc.Label)], t.prototype, "Ad_string", void 0),
            r([u(cc.Label)], t.prototype, "Ad_desc", void 0),
            r([u(cc.Node)], t.prototype, "Maskbg", void 0),
            r([l], t)
        );
    })(cc.Component);
o.default = f;
