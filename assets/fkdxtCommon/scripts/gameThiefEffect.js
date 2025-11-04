var c = require;
var v = module;
var a = exports;
var _e,
    P =
        (this && this.__extends) ||
        ((_e = function e(c, v) {
            return (_e =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (c, v) {
                        c.__proto__ = v;
                    }) ||
                function (c, v) {
                    for (var a in v) {
                        Object.prototype.hasOwnProperty.call(v, a) && (c[a] = v[a]);
                    }
                })(c, v);
        }),
        function (c, v) {
            function a() {
                this.constructor = c;
            }
            _e(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
        }),
    t =
        (this && this.__decorate) ||
        function (c, v, a, e) {
            var P,
                t = arguments.length,
                w = t < 3 ? v : null === e ? (e = Object.getOwnPropertyDescriptor(v, a)) : e;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                w = Reflect.decorate(c, v, a, e);
            else
                for (var r = c.length - 1; r >= 0; r--) {
                    (P = c[r]) && (w = (t < 3 ? P(w) : t > 3 ? P(v, a, w) : P(v, a)) || w);
                }
            return t > 3 && w && Object.defineProperty(v, a, w), w;
        };
Object.defineProperty(a, "__esModule", {value: !0});
var w = c("Core"),
    r = c("gameThiefGameUtils"),
    n = cc._decorator,
    s = n.ccclass,
    o = n.property,
    p = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (v.closeNode = null), (v._beffect = !1), v;
        }
        return (
            P(v, c),
            (v.prototype.start = function () {}),
            (v.prototype.onEnable = function () {
                (this._beffect = w.Core.AudioManager.effectVolume > 0), this.updateEffectSwitch();
            }),
            (v.prototype.updateEffectSwitch = function () {
                this.closeNode.active = !this._beffect;
            }),
            (v.prototype.onClickBtn = function () {
                r.default.openEffect("click");
                var c = w.Core.AudioManager.effectVolume > 0,
                    v = c ? 0 : 1;
                w.Core.AudioManager.setEffectVolume(v), (c = !c), (this._beffect = c), this.updateEffectSwitch();
            }),
            t([o(cc.Node)], v.prototype, "closeNode", void 0),
            t([s], v)
        );
    })(cc.Component);
a.default = p;
