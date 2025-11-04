var t = require;
var e = module;
var o = exports;
var _n15,
    i =
        (this && this.__extends) ||
        ((_n15 = function n(t, e) {
            return (_n15 =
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
            _n15(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (t, e, o, n) {
            var i,
                c = arguments.length,
                r = c < 3 ? e : null === n ? (n = Object.getOwnPropertyDescriptor(e, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                r = Reflect.decorate(t, e, o, n);
            else
                for (var s = t.length - 1; s >= 0; s--) {
                    (i = t[s]) && (r = (c < 3 ? i(r) : c > 3 ? i(e, o, r) : i(e, o)) || r);
                }
            return c > 3 && r && Object.defineProperty(e, o, r), r;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var r = t("oyhcrGameLvBase"),
    s = cc._decorator,
    a = s.ccclass,
    p = s.property,
    h = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (e.nodeRoom = null), (e.callShowPng = null), (e.callHideArray = []), e;
        }
        return (
            i(e, t),
            (e.prototype.start = function () {
                this.nodeRoom.position = cc.v3(-320, 378, 0);
            }),
            (e.prototype.onClickToggle = function (t, e) {
                var o = this;
                cc.Tween.stopAllByTarget(this.nodeRoom),
                    cc
                        .tween(this.nodeRoom)
                        .to(3, {position: cc.v3(63, 378, 0)})
                        .call(function () {
                            for (var t = 0; t < o.callHideArray.length; t++) {
                                o.callHideArray[t].active = !1;
                            }
                            (o.callShowPng.active = !0), e && e();
                        })
                        .start();
            }),
            c([p(cc.Node)], e.prototype, "nodeRoom", void 0),
            c([p(cc.Node)], e.prototype, "callShowPng", void 0),
            c([p(cc.Node)], e.prototype, "callHideArray", void 0),
            c([a], e)
        );
    })(r.default);
o.default = h;
