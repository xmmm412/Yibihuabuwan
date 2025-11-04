var e = require;
var t = module;
var o = exports;
var _n2,
    r =
        (this && this.__extends) ||
        ((_n2 = function n(e, t) {
            return (_n2 =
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
            _n2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var r,
                i = arguments.length,
                a = i < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var c = e.length - 1; c >= 0; c--) {
                    (r = e[c]) && (a = (i < 3 ? r(a) : i > 3 ? r(t, o, a) : r(t, o)) || a);
                }
            return i > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("Core"),
    c = cc._decorator,
    l = c.ccclass,
    s =
        (c.property,
        (function (e) {
            function t() {
                return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
                r(t, e),
                (t.prototype.onLoad = function () {
                    a.Core.EventManager.on("mask_enterAni", this.fadeInAni, this),
                        a.Core.EventManager.on("mask_outAni", this.fadeOutAni, this);
                }),
                (t.prototype.onDestory = function () {
                    a.Core.EventManager.off("mask_enterAni", this.fadeInAni, this),
                        a.Core.EventManager.off("mask_outAni", this.fadeOutAni, this);
                }),
                (t.prototype.fadeOutAni = function (e) {
                    cc.isValid(this.node) &&
                        ((this.node.zIndex = cc.macro.MAX_ZINDEX),
                        (this.node.opacity = 0),
                        cc.Tween.stopAllByTarget(this.node),
                        cc
                            .tween(this.node)
                            .to(0.5, {opacity: 255})
                            .call(function () {
                                e && e();
                            })
                            .start());
                }),
                (t.prototype.fadeInAni = function (e) {
                    cc.isValid(this.node) &&
                        ((this.node.zIndex = cc.macro.MAX_ZINDEX),
                        (this.node.opacity = 255),
                        cc.Tween.stopAllByTarget(this.node),
                        cc
                            .tween(this.node)
                            .to(0.5, {opacity: 0})
                            .call(function () {
                                e && e();
                            })
                            .start());
                }),
                i([l], t)
            );
        })(cc.Component));
o.default = s;
