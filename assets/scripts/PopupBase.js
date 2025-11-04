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
var a = cc._decorator,
    s = a.ccclass,
    c = a.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.background = null),
                (t.main = null),
                (t.animDuration = 0.3),
                (t.blocker = null),
                (t.options = null),
                (t.finishCallback = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.show = function (e, t) {
                var o = this;
                return (
                    void 0 === t && (t = this.animDuration),
                    new Promise(function (n) {
                        o.options = e;
                        var i = o.background,
                            r = o.main;
                        if (((o.node.active = !0), o.init(o.options), o.updateDisplay(o.options), 0 == t))
                            return o.onShow && o.onShow(), void n();
                        (r.active = !0),
                            (r.scale = 0.5),
                            (r.opacity = 0),
                            i &&
                                ((i.active = !0),
                                (i.opacity = 0),
                                cc
                                    .tween(i)
                                    .to(0.8 * t, {opacity: 200})
                                    .start()),
                            r
                                ? cc
                                      .tween(r)
                                      .to(t, {scale: 1, opacity: 255}, {easing: "backOut"})
                                      .call(function () {
                                          o.onShow && o.onShow(), n();
                                      })
                                      .start()
                                : (o.onShow && o.onShow(), n());
                    })
                );
            }),
            (t.prototype.hide = function (e, t) {
                var o = this;
                return (
                    void 0 === e && (e = !1),
                    void 0 === t && (t = this.animDuration),
                    new Promise(function (n) {
                        var i = o.node;
                        if (0 == t)
                            return (
                                o.blocker && (o.blocker.active = !1),
                                (i.active = !1),
                                o.onHide && o.onHide(e),
                                n(),
                                void (o.finishCallback && o.finishCallback(e))
                            );
                        if (0 !== t) {
                            var r = o.blocker;
                            r ||
                                ((r = o.blocker = new cc.Node("blocker")).addComponent(cc.BlockInputEvents),
                                r.setParent(i),
                                r.setContentSize(i.getContentSize())),
                                (r.active = !0);
                        }
                        o.background &&
                            cc
                                .tween(o.background)
                                .delay(0.2 * t)
                                .to(0.8 * t, {opacity: 0})
                                .start(),
                            o.main
                                ? cc
                                      .tween(o.main)
                                      .to(t, {scale: 0.5, opacity: 0}, {easing: "backIn"})
                                      .call(function () {
                                          o.blocker && (o.blocker.active = !1),
                                              (i.active = !1),
                                              o.onHide && o.onHide(e),
                                              n(),
                                              o.finishCallback && o.finishCallback(e);
                                      })
                                      .start()
                                : (o.blocker && (o.blocker.active = !1),
                                  (i.active = !1),
                                  o.onHide && o.onHide(e),
                                  n(),
                                  o.finishCallback && o.finishCallback(e));
                    })
                );
            }),
            (t.prototype.init = function () {}),
            (t.prototype.updateDisplay = function () {}),
            (t.prototype.onShow = function () {}),
            (t.prototype.onHide = function () {}),
            (t.prototype.setFinishCallback = function (e) {
                this.finishCallback = e;
            }),
            r([c({type: cc.Node})], t.prototype, "background", void 0),
            r([c({type: cc.Node})], t.prototype, "main", void 0),
            r([s], t)
        );
    })(cc.Component);
o.default = l;
