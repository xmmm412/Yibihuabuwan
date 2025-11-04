var t = require;
var e = module;
var o = exports;
var _n13,
    i =
        (this && this.__extends) ||
        ((_n13 = function n(t, e) {
            return (_n13 =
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
            _n13(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
            return (e.nodeHoleArr = []), (e.nodeBg = null), (e.m_index = 0), e;
        }
        return (
            i(e, t),
            (e.prototype.initData = function () {
                t.prototype.initData.call(this), (this.m_index = 0);
            }),
            (e.prototype.onClickItem = function (t, e) {
                var o = this.nodeHoleArr[this.m_index];
                o &&
                    ((o.active = !0),
                    (o.opacity = 0),
                    cc.Tween.stopAllByTarget(o),
                    cc
                        .tween(o)
                        .to(0.5, {opacity: 255})
                        .call(function () {
                            e && e();
                        })
                        .start(),
                    cc.Tween.stopAllByTarget(this.nodeBg),
                    (this.nodeBg.angle = 0),
                    cc
                        .tween(this.nodeBg)
                        .repeat(
                            2,
                            cc
                                .tween()
                                .to(0.15, {angle: 1})
                                .to(0.15, {angle: 0})
                                .to(0.15, {angle: -1})
                                .to(0.15, {angle: 0})
                        )
                        .start(),
                    this.m_index++);
            }),
            c([p([cc.Node])], e.prototype, "nodeHoleArr", void 0),
            c([p(cc.Node)], e.prototype, "nodeBg", void 0),
            c([a], e)
        );
    })(r.default);
o.default = h;
