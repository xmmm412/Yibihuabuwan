var e = require;
var t = module;
var o = exports;
var _n3,
    i =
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
    c =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                c = arguments.length,
                a = c < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (i = e[r]) && (a = (c < 3 ? i(a) : c > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return c > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("AqqqCommon"),
    r = e("AqqqGameSound"),
    s = cc._decorator,
    l = s.ccclass,
    d =
        (s.property,
        (function (e) {
            function t() {
                return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
                i(t, e),
                (t.prototype.start = function () {}),
                (t.prototype.touchEnd = function () {
                    console.log("进入游戏");
                    if (
                        (r.AqqqGameSound.playButtonEffect(),
                        Math.floor(parseInt(this.node.name) / 1e3) != a.default.LOCKED)
                    ) {
                        console.log("Element的name",this.node.name);
                        var e = new cc.Event.EventCustom("elementClick", !0);
                        return (
                            (e.detail = (parseInt(this.node.name) % 1e3).toString()), void this.node.dispatchEvent(e)
                        );
                    }
                    a.default.showToast("Level locked!");
                }),
                c([l], t)
            );
        })(cc.Component));
o.default = d;
