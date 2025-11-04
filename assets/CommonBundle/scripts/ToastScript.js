var t = require;
var e = module;
var o = exports;
var _r7,
    n =
        (this && this.__extends) ||
        ((_r7 = function r(t, e) {
            return (_r7 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (t, e) {
                        t.__proto__ = e;
                    }) ||
                function (t, e) {
                    for (var o in e) {
                        Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                    }
                })(t, e);
        }),
        function (t, e) {
            function o() {
                this.constructor = t;
            }
            _r7(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (t, e, o, r) {
            var n,
                i = arguments.length,
                a = i < 3 ? e : null === r ? (r = Object.getOwnPropertyDescriptor(e, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(t, e, o, r);
            else
                for (var c = t.length - 1; c >= 0; c--) {
                    (n = t[c]) && (a = (i < 3 ? n(a) : i > 3 ? n(e, o, a) : n(e, o)) || a);
                }
            return i > 3 && a && Object.defineProperty(e, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = cc._decorator,
    c = a.ccclass,
    s = a.property,
    l = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (e.toastLabel = null), e;
        }
        return (
            n(e, t),
            (e.prototype.start = function () {}),
            (e.prototype.showToast = function (t) {
                var e = this;
                this.toastLabel.string = t;
                var o = cc.director.getScene().children[0].convertToWorldSpaceAR(cc.v2(0, 0)),
                    r = this.node.parent.convertToNodeSpaceAR(o);
                (this.node.x = r.x),
                    (this.node.y = r.y),
                    this.node.runAction(
                        cc.sequence(
                            cc.delayTime(0.5),
                            cc.spawn(cc.moveBy(0.3, cc.v2(0, 150)), cc.fadeOut(0.3)),
                            cc.callFunc(function () {
                                e.node.removeFromParent();
                            })
                        )
                    );
            }),
            i([s(cc.Label)], e.prototype, "toastLabel", void 0),
            i([c], e)
        );
    })(cc.Component);
o.default = l;
