var c = require;
var v = module;
var a = exports;
var _e9,
    P =
        (this && this.__extends) ||
        ((_e9 = function e(c, v) {
            return (_e9 =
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
            _e9(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
var w = c("gameThiefGameData"),
    r = c("gameThiefGameUtils"),
    n = c("gameThiefViewControl"),
    s = cc._decorator,
    o = s.ccclass,
    p = s.property,
    d = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (
                (v.nowNode = null),
                (v.lockNode = null),
                (v.unlockNode = null),
                (v.lvLabel = null),
                (v._lv = -1),
                (v._selectLvLayer = null),
                (v._isInit = !1),
                v
            );
        }
        return (
            P(v, c),
            (v.prototype.start = function () {}),
            (v.prototype.updateUI = function (c, v) {
                this._isInit ||
                    ((this._isInit = !0), (this._selectLvLayer = c), (this._lv = v), (this.lvLabel.string = v + "")),
                    v < w.default.NOW_LV
                        ? ((this.lockNode.active = !1), (this.unlockNode.active = !0), (this.nowNode.active = !1))
                        : v == w.default.NOW_LV
                        ? ((this.lockNode.active = !1), (this.unlockNode.active = !1), (this.nowNode.active = !0))
                        : ((this.lockNode.active = !0), (this.unlockNode.active = !1), (this.nowNode.active = !1));
            }),
            (v.prototype.onClickItem = function () {
                r.default.openEffect("click"),
                    n.default.getManager(n.GAME_STATU.MAIN).setGameStatu(n.GAME_STATU.GAME, this._lv);
            }),
            t([p(cc.Node)], v.prototype, "nowNode", void 0),
            t([p(cc.Node)], v.prototype, "lockNode", void 0),
            t([p(cc.Node)], v.prototype, "unlockNode", void 0),
            t([p(cc.Label)], v.prototype, "lvLabel", void 0),
            t([o], v)
        );
    })(cc.Component);
a.default = d;
