var e = require;
var t = module;
var o = exports;
var _i8,
    a =
        (this && this.__extends) ||
        ((_i8 = function i(e, t) {
            return (_i8 =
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
            _i8(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    n =
        (this && this.__decorate) ||
        function (e, t, o, i) {
            var a,
                n = arguments.length,
                c = n < 3 ? t : null === i ? (i = Object.getOwnPropertyDescriptor(t, o)) : i;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, i);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (a = e[r]) && (c = (n < 3 ? a(c) : n > 3 ? a(t, o, c) : a(t, o)) || c);
                }
            return n > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0}), (o.SCALE_DIR_ENUM = void 0);
var c,
    r = cc._decorator,
    s = r.ccclass,
    l = r.property;
(function (e) {
    (e[(e.ALL = 0)] = "ALL"), (e[(e.X = 1)] = "X"), (e[(e.Y = 2)] = "Y");
})((c = o.SCALE_DIR_ENUM || (o.SCALE_DIR_ENUM = {})));
var d = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        return (
            (t.dir = c.ALL),
            (t.scaleNode = null),
            (t.maxScale = 1.2),
            (t.minScale = 1),
            (t.toMaxTime = 0.2),
            (t.toMinTime = 0.06),
            (t.doDelayTime = 1),
            t
        );
    }
    return (
        a(t, e),
        (t.prototype.start = function () {}),
        (t.prototype.onEnable = function () {
            var e = this;
            (this.scaleNode = this.scaleNode ? this.scaleNode : this.node),
                (this.scaleNode.opacity = 0),
                this.dir == c.ALL
                    ? this.scaleNode.runAction(
                          cc.sequence(
                              cc.delayTime(this.doDelayTime),
                              cc.callFunc(function () {
                                  e.scaleNode.scale = 0.1;
                              }),
                              cc.spawn(cc.fadeIn(this.toMaxTime), cc.scaleTo(this.toMaxTime, this.maxScale)),
                              cc.scaleTo(this.toMinTime, this.minScale)
                          )
                      )
                    : this.dir == c.X &&
                      this.scaleNode.runAction(
                          cc.sequence(
                              cc.delayTime(this.doDelayTime),
                              cc.callFunc(function () {
                                  e.scaleNode.scaleX = 0.1;
                              }),
                              cc.spawn(
                                  cc.fadeIn(this.toMaxTime),
                                  cc.scaleTo(this.toMaxTime, this.maxScale, this.scaleNode.scaleY)
                              ),
                              cc.scaleTo(this.toMinTime, this.minScale)
                          )
                      );
        }),
        (t.prototype.onDisable = function () {}),
        n([l({type: cc.Enum(c)})], t.prototype, "dir", void 0),
        n([l(cc.Node)], t.prototype, "scaleNode", void 0),
        n([l(cc.Integer)], t.prototype, "maxScale", void 0),
        n([l(cc.Integer)], t.prototype, "minScale", void 0),
        n([l(cc.Integer)], t.prototype, "toMaxTime", void 0),
        n([l(cc.Integer)], t.prototype, "toMinTime", void 0),
        n([l(cc.Integer)], t.prototype, "doDelayTime", void 0),
        n([s], t)
    );
})(cc.Component);
o.default = d;
