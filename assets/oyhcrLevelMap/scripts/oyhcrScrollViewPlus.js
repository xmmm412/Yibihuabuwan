var e = require;
var t = module;
var o = exports;
var _n4,
    r =
        (this && this.__extends) ||
        ((_n4 = function n(e, t) {
            return (_n4 =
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
            _n4(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var r,
                i = arguments.length,
                c = i < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, n);
            else
                for (var l = e.length - 1; l >= 0; l--) {
                    (r = e[l]) && (c = (i < 3 ? r(c) : i > 3 ? r(t, o, c) : r(t, o)) || c);
                }
            return i > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("oyhcrScrollViewPlusItem"),
    l = cc._decorator,
    s = l.ccclass,
    a = l.property,
    u = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.caculatePosition = !1), t;
        }
        var o;
        return (
            r(t, e),
            (o = t),
            (t.prototype.onEnable = function () {
                e.prototype.onEnable.call(this),
                    this.node.on("scrolling", this._onScrollingDrawCallOpt, this),
                    this.scrollToTop(0.01);
            }),
            (t.prototype.onDisable = function () {
                e.prototype.onDisable.call(this), this.node.off("scrolling", this._onScrollingDrawCallOpt, this);
            }),
            (t.prototype._onScrollingDrawCallOpt = function () {
                0 != this.content.childrenCount && this.optDc();
            }),
            (t.prototype.optDc = function () {
                o.optDc(this, this.caculatePosition);
            }),
            (t.optDc = function (e, t) {
                var o = e.node.parent.convertToWorldSpaceAR(
                        cc.v2(e.node.x - e.node.anchorX * e.node.width, e.node.y - e.node.anchorY * e.node.height)
                    ),
                    n = cc.rect(o.x, o.y, e.node.width, e.node.height);
                e.content.children.forEach(function (e) {
                    var o = e.getComponent(c.default);
                    if (null != o) {
                        var r = e.getBoundingBoxToWorld();
                        r.intersects(n)
                            ? (o.isShowing || ((o.isShowing = !0), o.publishOnEnterScrollView()),
                              t &&
                                  o.isShowing &&
                                  o.publishOnPositionChange(
                                      (r.x - (n.x - r.width / 2)) / (r.width + n.width),
                                      (r.y - (n.y - r.height / 2)) / (r.height + n.height)
                                  ))
                            : o.isShowing && ((o.isShowing = !1), o.publishOnExitScrollView());
                    }
                });
            }),
            i(
                [a({tooltip: "是否计算在可视区域中Item的相对位置（可能会相对耗性能）"})],
                t.prototype,
                "caculatePosition",
                void 0
            ),
            (o = i([s], t))
        );
    })(cc.ScrollView);
o.default = u;
