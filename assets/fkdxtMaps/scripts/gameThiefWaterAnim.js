var e = require;
var t = module;
var o = exports;
var _c11,
    n =
        (this && this.__extends) ||
        ((_c11 = function c(e, t) {
            return (_c11 =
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
            _c11(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, c) {
            var n,
                r = arguments.length,
                i = r < 3 ? t : null === c ? (c = Object.getOwnPropertyDescriptor(t, o)) : c;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                i = Reflect.decorate(e, t, o, c);
            else
                for (var a = e.length - 1; a >= 0; a--) {
                    (n = e[a]) && (i = (r < 3 ? n(i) : r > 3 ? n(t, o, i) : n(t, o)) || i);
                }
            return r > 3 && i && Object.defineProperty(t, o, i), i;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var i = cc._decorator,
    a = i.ccclass,
    s =
        (i.property,
        (function (e) {
            function t() {
                return (null !== e && e.apply(this, arguments)) || this;
            }
            return (
                n(t, e),
                (t.prototype.start = function () {
                    (this.node.scale = 0),
                        this.node.runAction(
                            cc
                                .sequence(
                                    cc.scaleTo(1, 1),
                                    cc.delayTime(2),
                                    cc.scaleTo(1, 0),
                                    cc.delayTime(2),
                                    cc.callFunc(function () {
                                        console.log("ccccccccccc");
                                    })
                                )
                                .repeatForever()
                        );
                }),
                r([a], t)
            );
        })(cc.Component));
o.default = s;
