var c = require;
var v = module;
var a = exports;
var _e5,
    P =
        (this && this.__extends) ||
        ((_e5 = function e(c, v) {
            return (_e5 =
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
            _e5(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
    r = c("AllGameConfigs"),
    n = cc._decorator,
    s = n.ccclass,
    o = n.property,
    p = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (
                (v.lStartNode = null),
                (v.ropeEnd = null),
                (v.gamePng = null),
                (v.ctx_1 = null),
                (v.ctx_2 = null),
                (v.propNode = null),
                (v.nodeHideArray = []),
                v
            );
        }
        return (
            P(v, c),
            (v.prototype.onLoad = function () {}),
            (v.prototype.start = function () {}),
            (v.prototype.initGraphics = function (c) {
                (this.ctx_1.strokeColor = new cc.Color(80, 60, 36)),
                    (this.ctx_1.lineJoin = cc.Graphics.LineJoin.ROUND),
                    (this.ctx_1.lineCap = cc.Graphics.LineCap.ROUND),
                    (this.ctx_2.strokeColor = new cc.Color(255, 205, 152)),
                    (this.ctx_2.lineJoin = cc.Graphics.LineJoin.ROUND),
                    (this.ctx_2.lineCap = cc.Graphics.LineCap.ROUND),
                    (this.ctx_1.lineWidth = c),
                    (this.ctx_2.lineWidth = c - 4);
            }),
            (v.prototype.setGamePng = function (c, v) {
                var a,
                    e = this;
                if (
                    ((a =
                        c <= 40
                            ? r.FKDXT_BUNDLE_NAMES.FIRSTPNG
                            : c <= 80
                            ? r.FKDXT_BUNDLE_NAMES.CENTERPNG
                            : r.FKDXT_BUNDLE_NAMES.END),
                    cc.assetManager.getBundle(a))
                ) {
                    var P = c + "_" + v;
                    w.Core.ResLoader.load(
                        a,
                        P,
                        function (c) {
                            e.gamePng.spriteFrame = c;
                        },
                        cc.SpriteFrame
                    );
                } else
                    (P =
                        "https://oss.leyungame.com/proj_smallgame/game_pro70YiBiHuaBuWan/GameRes/fkdxt/" +
                        c +
                        "_" +
                        v +
                        ".jpg"),
                        cc.assetManager.loadRemote(P, function (c, v) {
                            e.gamePng.spriteFrame = new cc.SpriteFrame(v);
                        });
            }),
            (v.prototype.hideHands = function () {
                (this.lStartNode.active = !1),
                    (this.ropeEnd.active = !1),
                    (this.ctx_1.node.active = !1),
                    (this.ctx_2.node.active = !1),
                    (this.propNode.active = !1),
                    this.gamePng.node.removeAllChildren();
                for (var c = 0; c < this.nodeHideArray.length; c++) {
                    this.nodeHideArray[c].active = !1;
                }
                var v = this.node.getChildByName("target");
                v && (v.active = !1);
            }),
            t([o(cc.Node)], v.prototype, "lStartNode", void 0),
            t([o(cc.Node)], v.prototype, "ropeEnd", void 0),
            t([o(cc.Sprite)], v.prototype, "gamePng", void 0),
            t([o(cc.Graphics)], v.prototype, "ctx_1", void 0),
            t([o(cc.Graphics)], v.prototype, "ctx_2", void 0),
            t([o(cc.Node)], v.prototype, "propNode", void 0),
            t([o(cc.Node)], v.prototype, "nodeHideArray", void 0),
            t([s], v)
        );
    })(cc.Component);
a.default = p;
