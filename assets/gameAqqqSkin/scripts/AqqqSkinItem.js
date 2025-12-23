var e = require;
var t = module;
var o = exports;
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
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function o() {
                this.constructor = e;
            }
            _n(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
                for (var c = e.length - 1; c >= 0; c--) {
                    (i = e[c]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("AqqqCommon"),
    c = e("AqqqGameGoods"),
    s = e("AqqqGameSound"),
    l = cc._decorator,
    d = l.ccclass,
    p =
        (l.property,
        (function (e) {
            function t() {
                return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
                i(t, e),
                (t.prototype.click = function () {
                    s.AqqqGameSound.playButtonEffect();
                    var e = c.AqqqGameGoods.GoodsId_Skin_0 + parseInt(this.node.name);
                    if (c.AqqqGameGoods.getGoodsNum(e) > 0) {
                        if (this.node.name != c.AqqqGameGoods.getCurrSkin()) {
                            var t = new cc.Event.EventCustom("currChange", !0);
                            (t.detail = this.node), this.node.dispatchEvent(t);
                        }
                    } else if (
                        c.AqqqGameGoods.getGoodsNum(c.AqqqGameGoods.GoodsId_Gold) >=
                        a.default.skinPrice[parseInt(this.node.name)]
                    ) {
                        var o = new cc.Event.EventCustom("unlock", !0);
                        (o.detail = this.node), this.node.dispatchEvent(o);
                    } else a.default.showToast("Not enough coins");
                }),
                (t.prototype.start = function () {}),
                r([d], t)
            );
        })(cc.Component));
o.default = p;
