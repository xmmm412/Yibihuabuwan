var e = require;
var t = module;
var o = exports;
var _c2,
    n =
        (this && this.__extends) ||
        ((_c2 = function c(e, t) {
            return (_c2 =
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
            _c2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    s = i.property,
    p = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.isOneWay = !0), (t._initPos = null), t;
        }
        return (
            n(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                var e = this;
                this._initPos
                    ? ((this.node.scaleX = 1), (this.node.x = this._initPos.x), (this.node.y = this._initPos.y))
                    : (this._initPos = cc.v2(this.node.x, this.node.y));
                var t = this.node.x > 100 ? -504 - this.node.width : this.node.width + 504;
                this.isOneWay
                    ? this.node.runAction(
                          cc
                              .sequence(
                                  cc.moveTo(3, cc.v2(t, this.node.y)),
                                  cc.callFunc(function () {
                                      (e.node.x = e._initPos.x), (e.node.y = e._initPos.y);
                                  }),
                                  cc.delayTime(1)
                              )
                              .repeatForever()
                      )
                    : this.node.runAction(
                          cc
                              .sequence(
                                  cc.moveTo(3, cc.v2(t, this.node.y)),
                                  cc.callFunc(function () {
                                      e.node.scaleX = -e.node.scaleX;
                                  }),
                                  cc.delayTime(0.5),
                                  cc.moveTo(3, cc.v2(this._initPos.x, this._initPos.y)),
                                  cc.callFunc(function () {
                                      e.node.scaleX = -e.node.scaleX;
                                  }),
                                  cc.delayTime(0.5)
                              )
                              .repeatForever()
                      );
            }),
            (t.prototype.onDisable = function () {
                this.node.stopAllActions();
            }),
            r([s(cc.Boolean)], t.prototype, "isOneWay", void 0),
            r([a], t)
        );
    })(cc.Component);
o.default = p;
