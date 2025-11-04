var c = require;
var v = module;
var a = exports;
var _e11,
    P =
        (this && this.__extends) ||
        ((_e11 = function e(c, v) {
            return (_e11 =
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
            _e11(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
Object.defineProperty(a, "__esModule", {value: !0}), (a.TOUCH_TAG = void 0);
var w,
    r = c("gameThiefGameData"),
    n = c("gameThiefGameUtils"),
    s = c("gameThiefViewControl"),
    o = cc._decorator,
    p = o.ccclass,
    d = o.property;
(function (c) {
    (c[(c.INIT = 0)] = "INIT"),
        (c[(c.SUCCESS = 1)] = "SUCCESS"),
        (c[(c.FAIL_1 = 2)] = "FAIL_1"),
        (c[(c.FAIL_2 = 3)] = "FAIL_2"),
        (c[(c.FAIL_3 = 4)] = "FAIL_3"),
        (c[(c.FAIL_4 = 5)] = "FAIL_4");
})((w = a.TOUCH_TAG || (a.TOUCH_TAG = {})));
var g = (function (c) {
    function v() {
        var v = (null !== c && c.apply(this, arguments)) || this;
        return (v.touchTag = w.SUCCESS), (v.touchCallAnim = null), v;
    }
    var a;
    return (
        P(v, c),
        (a = v),
        (v.prototype.start = function () {}),
        (v.prototype.playTouchAnim = function () {
            this.touchCallAnim && this.touchCallAnim.play(), n.default.openEffect("fail");
            var c = "gameThiefLvSpecial_" + s.default.getManager(s.GAME_STATU.GAME)._lv,
                v = this.node.getComponent(c);
            v && v.doSpecialLogic && v.doSpecialLogic();
        }),
        (v.prototype.onBeginContact = function (c, v, e) {
            if (!r.default.IS_GAME_END) {
                var P = s.default.getManager(s.GAME_STATU.GAME),
                    t = v.node,
                    n = e.node;
                if ("column" == t.group && "rope" == n.group) {
                    var o = t.getComponent(a),
                        p = o.touchTag;
                    if ((P.gPlayingManager.clearHint(), p == w.SUCCESS)) {
                        var d = new cc.Node();
                        (d.name = "getProp"),
                            (d.addComponent(cc.Sprite).spriteFrame = t.getComponent(cc.Sprite).spriteFrame),
                            n.addChild(d),
                            (t.active = !1),
                            (r.default.IS_GAME_END = !0),
                            P.gameOver(o.touchTag);
                    } else
                        r.default.IS_SHIELD_TOUCH_ERROR ||
                            ((r.default.IS_GAME_END = !0),
                            this.playTouchAnim(),
                            setTimeout(function () {
                                P.gameOver(o.touchTag);
                            }, 1500),
                            s.default.createLightEffect(1, n.convertToWorldSpaceAR(cc.v2(0, 0))));
                }
            }
        }),
        t([d({type: cc.Enum(w)})], v.prototype, "touchTag", void 0),
        t([d(cc.Animation)], v.prototype, "touchCallAnim", void 0),
        (a = t([p], v))
    );
})(cc.Component);
a.default = g;
