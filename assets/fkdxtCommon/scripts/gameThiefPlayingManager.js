var c = require;
var v = module;
var a = exports;
var _e8,
    P =
        (this && this.__extends) ||
        ((_e8 = function e(c, v) {
            return (_e8 =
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
            _e8(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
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
Object.defineProperty(a, "__esModule", {value: !0}), (a.NOW_PLAYING_STATU = void 0);
var w = c("Core"),
    r = c("AllGameConfigs"),
    n = c("gameThiefGameData"),
    s = c("gameThiefGameUtils"),
    o = c("gameThiefViewControl"),
    p = c("gameThiefLvManager"),
    d = c("gameThiefTouchElem"),
    g = cc._decorator,
    m = g.ccclass,
    i = g.property,
    l =
        (cc.Node,
        cc.Vec2,
        cc.Vec2,
        cc.Vec2,
        cc.Float,
        function (c, v) {
            (this.column = c),
                (this.columnWorldPos = this.column.parent.convertToWorldSpaceAR(this.column.position)),
                (this.startWorldPos = v),
                (this.preTangentWorldPos = this.startWorldPos),
                (this.rad = 0);
        });
a.NOW_PLAYING_STATU = cc.Enum({INIT: 0, BEGIN: 2, READYEND: 3, END: 4});
var f = (function (c) {
    function v() {
        var v = (null !== c && c.apply(this, arguments)) || this;
        return (
            (v.pTouchingNode = null),
            (v.pLvNode = null),
            (v.lineWidth = 0),
            (v.hintGraphics = null),
            (v.ropeEnd = null),
            (v.ropeStart = null),
            (v.nowPlayingStatu = a.NOW_PLAYING_STATU.INIT),
            (v.columns = []),
            (v.mouseWorldPos = new cc.Vec2(0, 0)),
            (v._lastSp = cc.v2(0, 0)),
            (v.newTangentP = new cc.Vec2(0, 1)),
            (v._lvManager = null),
            v
        );
    }
    return (
        P(v, c),
        (v.prototype.onLoad = function () {
            this.registerEvent();
        }),
        (v.prototype.start = function () {}),
        (v.prototype.init = function (c, v) {
            var e = this;
            this.columns = [];
            var P = this;
            (this.nowPlayingStatu = a.NOW_PLAYING_STATU.INIT),
                this.pLvNode.removeAllChildren(),
                (this._lvManager = null),
                (this.ropeEnd = null),
                (this.ropeStart = null),
                w.Core.ResLoader.load(
                    r.FKDXT_BUNDLE_NAMES.MAP,
                    "lv/lv_" + c,
                    function (c) {
                        var a = cc.instantiate(c),
                            t = a.getComponent(p.default);
                        e.pLvNode.addChild(a),
                            t.initGraphics(e.lineWidth),
                            "function" == typeof v && v(t),
                            setTimeout(function () {
                                P._lvManager = t;
                                var c = t.lStartNode;
                                P.columns.push(new l(c, c.parent.convertToWorldSpaceAR(cc.v2(c.x, c.y)))),
                                    (P.ropeEnd = t.ropeEnd),
                                    (P.ropeStart = c),
                                    (n.default.IS_GAME_END = !1);
                            }, 50);
                    },
                    cc.Prefab
                );
        }),
        (v.prototype.registerEvent = function () {
            this.pTouchingNode.on("touchstart", this.onTouchStart, this),
                this.pTouchingNode.on("touchmove", this.onTouchMmove, this),
                this.pTouchingNode.on("touchend", this.onTouchUp, this),
                this.pTouchingNode.on("touchcancel", this.onTouchUp, this);
        }),
        (v.prototype.onTouchStart = function (c) {
            (this.mouseWorldPos = c.getLocation().add(new cc.Vec2(0, 30))), s.default.openEffect("handPush");
        }),
        (v.prototype.onTouchMmove = function (c) {
            this.nowPlayingStatu == a.NOW_PLAYING_STATU.INIT && (this.nowPlayingStatu = a.NOW_PLAYING_STATU.BEGIN),
                (this.mouseWorldPos = c.getLocation().add(new cc.Vec2(0, 30)));
        }),
        (v.prototype.onTouchUp = function () {}),
        (v.prototype.doToEndLogic = function () {
            o.default.getManager(o.GAME_STATU.GAME).doEndCallfunc();
        }),
        (v.prototype.setHandDir = function () {
            var c = this.ropeEnd.parent.convertToWorldSpaceAR(cc.v2(this.ropeEnd.x, this.ropeEnd.y)),
                v = this.columns[this.columns.length - 1].preTangentWorldPos,
                a = s.default.getTwoPointAngle(v, c) / 0.017453292 + 30,
                e = this.ropeEnd.children[0];
            this.columns.length <= 1 ? s.default.getTwoPointDis(c, v) > 3 && (e.angle = a) : (e.angle = a);
            var P = this.ropeStart.children[0],
                t = this.columns[0].column.children[0].convertToWorldSpaceAR(cc.v2(0, 0)),
                w = c;
            this.columns.length > 1 && (w = this.columns[1].startWorldPos),
                (a = s.default.getTwoPointAngle(t, w) / 0.017453292 + 30),
                (P.angle = a);
        }),
        (v.prototype.update = function (c) {
            if (c % 2 != 0 && this._lvManager && this.nowPlayingStatu != a.NOW_PLAYING_STATU.END) {
                this.clear();
                var v = this.columns[this.columns.length - 1].preTangentWorldPos,
                    e = this.ropeEnd.parent.convertToWorldSpaceAR(cc.v2(this.ropeEnd.x, this.ropeEnd.y)),
                    P = cc.v2();
                if (this.nowPlayingStatu == a.NOW_PLAYING_STATU.BEGIN)
                    (P = this.mouseWorldPos.sub(e).mul(3)),
                        (this.ropeEnd.getComponent(cc.RigidBody).linearVelocity = P);
                else if (this.nowPlayingStatu == a.NOW_PLAYING_STATU.READYEND) {
                    var t;
                    this.columns.length > 1
                        ? (P =
                              (t = this.ropeEnd.convertToNodeSpaceAR(v)).mag() < 20
                                  ? t.mul(10)
                                  : t.normalize().mul(3e3))
                        : s.default.getTwoPointDis(v, e) < 80
                        ? (s.default.openEffect("handCome"),
                          (P = cc.v2(0, 0)),
                          s.default.openEffect("success"),
                          (this.nowPlayingStatu = a.NOW_PLAYING_STATU.END),
                          this.doToEndLogic())
                        : (P = (t = this.ropeEnd.convertToNodeSpaceAR(v)).normalize().mul(3e3)),
                        (this.ropeEnd.getComponent(cc.RigidBody).linearVelocity = P);
                }
                this.setHandDir(), this.rayCastCheck(e), this.drawGame();
            }
        }),
        (v.prototype.drawGame = function () {
            var c = this.ropeEnd.parent.convertToWorldSpaceAR(cc.v2(this.ropeEnd.x, this.ropeEnd.y)),
                v = this.node.convertToNodeSpaceAR(c);
            this.moveTo(v.x, v.y);
            for (var a = this.columns.length - 1; a > 0; a--) {
                var e = this.columns[a],
                    P = e.column,
                    t = P.name,
                    w = this.node.convertToNodeSpaceAR(e.preTangentWorldPos);
                if ("circle" == t) {
                    if (1 != this.columns.length) {
                        var r = e.preTangentWorldPos.sub(e.columnWorldPos).normalize(),
                            n = this.node.convertToNodeSpaceAR(e.preTangentWorldPos.add(r.mul(this.lineWidth / 2)));
                        this.lineTo(n.x, n.y);
                    }
                    var o = this.node.convertToNodeSpaceAR(e.columnWorldPos);
                    if (e.rad >= 2 * Math.PI)
                        this.circle(o.x, o.y, P.width / 2 + this.lineWidth / 2), this.moveTo(w.x, w.y);
                    else {
                        var p = s.default.radOnePointOnCircle(e.startWorldPos, e.columnWorldPos);
                        this.arc(o.x, o.y, P.width / 2 + this.lineWidth / 2, p, p + e.rad, e.rad > 0);
                    }
                    var d = e.startWorldPos.sub(e.columnWorldPos).normalize(),
                        g = this.node.convertToNodeSpaceAR(e.startWorldPos.add(d.mul(this.lineWidth / 2)));
                    this.moveTo(g.x, g.y);
                } else this.lineTo(w.x, w.y);
            }
            var m = this.ropeStart.convertToWorldSpaceAR(cc.v2(0, 0)),
                i = this.node.convertToNodeSpaceAR(m);
            this.lineTo(i.x, i.y), this.stroke();
        }),
        (v.prototype.simplifyAllColums = function () {
            for (var c = this.columns[0], v = null, a = []; c; ) {
                var e = this.columns.indexOf(c),
                    P = c.column,
                    t = P.name,
                    w = e + 1;
                if (w > this.columns.length - 1) break;
                var r = this.columns[w],
                    n = r.column,
                    o = n.name;
                if ("polygon" != t || "polygon" != o || P != n) (v = null), a.push(e);
                else {
                    var p = c.preTangentWorldPos,
                        d = r.preTangentWorldPos;
                    if (v) {
                        var g = s.default.getTwoPointAngle(v, d),
                            m = s.default.getTwoPointAngle(p, d);
                        Math.abs(g - m) > 0.2 && ((v = null), a.push(e));
                    } else (v = cc.v2(p.x + 0, p.y + 0)), a.push(e);
                }
                c = r;
            }
            a.push(this.columns.length - 1);
            for (var i = [], l = 0; l < a.length; l++) {
                var f = a[l];
                i.push(this.columns[f]);
            }
            this.columns = i;
        }),
        (v.prototype.rayCastCheck = function (c) {
            var v = this.columns[this.columns.length - 1],
                e = v.column,
                P = this.columns.length > 1 ? v.preTangentWorldPos : v.startWorldPos,
                t = s.default.getLineOutSidePonit(this.lineWidth, P.x, P.y, c.x, c.y),
                w = s.default.getLineOutSidePonit(this.lineWidth, c.x, c.y, P.x, P.y),
                r = cc.director.getPhysicsManager().rayCast(w.right, t.left, cc.RayCastType.Closest),
                n = cc.director.getPhysicsManager().rayCast(w.left, t.right, cc.RayCastType.Closest);
            if (r.length >= 1 && n.length >= 1) {
                var o = r[0].collider.node,
                    p = n[0].collider.node;
                o == e ? r.splice(0, r.length) : p == e && n.splice(0, n.length);
            }
            if (r.length >= 1) {
                if ("circle" == (T = r[0].collider.node).name) this.circleLinePointCheck(T, c, r);
                else {
                    var d = r[0].point,
                        g = s.default.getLineOutSidePonit(this.lineWidth, d.x, d.y, w.right.x, w.right.y).right,
                        m = Math.floor(100 * g.x) / 100,
                        i = Math.floor(100 * g.y) / 100;
                    if (((g = cc.v2(m, i)), T != e)) {
                        var f = new l(T, g);
                        this.columns.push(f), this.checkHandIsTouchError(T, g);
                    } else if (this.nowPlayingStatu == a.NOW_PLAYING_STATU.BEGIN)
                        (f = new l(T, g)),
                            this._lastSp &&
                                this._lastSp.x &&
                                g.x != this._lastSp.x &&
                                g.y != this._lastSp.y &&
                                this.columns.push(f);
                    else {
                        var u = v.preTangentWorldPos,
                            h = s.default.getLineOutSidePonit(this.lineWidth, u.x, u.y, c.x, c.y),
                            y = cc.director.getPhysicsManager().rayCast(w.right, h.left, cc.RayCastType.Closest),
                            _ = cc.director.getPhysicsManager().rayCast(w.left, h.right, cc.RayCastType.Closest);
                        y.length < 1 && _.length < 1 && this.columns.pop();
                    }
                    this._lastSp = g;
                }
            } else if (n.length >= 1) {
                var T;
                "circle" == (T = n[0].collider.node).name
                    ? this.circleLinePointCheck(T, c, n)
                    : ((d = n[0].point),
                      (g = s.default.getLineOutSidePonit(this.lineWidth, d.x, d.y, w.left.x, w.left.y).left),
                      (m = Math.floor(100 * g.x) / 100),
                      (i = Math.floor(100 * g.y) / 100),
                      (g = cc.v2(m, i)),
                      T != e
                          ? ((f = new l(T, g)), this.columns.push(f), this.checkHandIsTouchError(T, g))
                          : this.nowPlayingStatu == a.NOW_PLAYING_STATU.BEGIN
                          ? ((f = new l(T, g)),
                            this._lastSp &&
                                this._lastSp.x &&
                                g.x != this._lastSp.x &&
                                g.y != this._lastSp.y &&
                                this.columns.push(f))
                          : ((u = v.preTangentWorldPos),
                            (h = s.default.getLineOutSidePonit(this.lineWidth, u.x, u.y, c.x, c.y)),
                            (y = cc.director.getPhysicsManager().rayCast(w.right, h.left, cc.RayCastType.Closest)),
                            (_ = cc.director.getPhysicsManager().rayCast(w.left, h.right, cc.RayCastType.Closest)),
                            y.length < 1 && _.length < 1 && this.columns.pop()),
                      (this._lastSp = g));
            } else if (this.columns.length > 1)
                if ("circle" == e.name)
                    (this.newTangentP = s.default.CalcQieDian(v.columnWorldPos, c, e.width / 2, v.preTangentWorldPos)),
                        v.rad *
                            (v.rad + s.default.radTwoPOnR(v.preTangentWorldPos, this.newTangentP, v.columnWorldPos)) <
                        0
                            ? this.columns.pop()
                            : ((v.rad += s.default.radTwoPOnR(
                                  v.preTangentWorldPos,
                                  this.newTangentP,
                                  v.columnWorldPos
                              )),
                              (v.preTangentWorldPos = this.newTangentP));
                else {
                    (u = v.preTangentWorldPos), (h = s.default.getLineOutSidePonit(this.lineWidth, u.x, u.y, c.x, c.y));
                    var C = cc.director.getPhysicsManager().rayCast(w.right, h.left, cc.RayCastType.Closest);
                    (_ = cc.director.getPhysicsManager().rayCast(w.left, h.right, cc.RayCastType.Closest)),
                        C.length < 1 && _.length < 1 && this.columns.pop();
                }
            this.columns.length > 3 && this.simplifyAllColums();
        }),
        (v.prototype.circleLinePointCheck = function (c, v, a) {
            var e = this.columns[this.columns.length - 1],
                P = e.column,
                t = c.parent.convertToWorldSpaceAR(cc.v2(c.x, c.y));
            if (c != P) {
                var w = s.default.CalcQieDian(t, v, c.width / 2, a[0].point),
                    r = new l(c, w);
                this.columns.push(r), this.checkHandIsTouchError(c, w);
            } else
                (this.newTangentP = s.default.CalcQieDian(e.columnWorldPos, v, P.width / 2, e.preTangentWorldPos)),
                    e.rad * (e.rad + s.default.radTwoPOnR(e.preTangentWorldPos, this.newTangentP, e.columnWorldPos)) < 0
                        ? this.columns.pop()
                        : ((e.rad += s.default.radTwoPOnR(e.preTangentWorldPos, this.newTangentP, e.columnWorldPos)),
                          (e.preTangentWorldPos = this.newTangentP));
        }),
        (v.prototype.checkHandIsTouchError = function (c, v) {
            var e = this;
            void 0 === v && (v = null);
            var P = c.getComponent(d.default);
            !P ||
                P.touchTag == d.TOUCH_TAG.SUCCESS ||
                n.default.IS_GAME_END ||
                n.default.IS_SHIELD_TOUCH_ERROR ||
                (this.clearHint(),
                P.playTouchAnim(),
                (n.default.IS_GAME_END = !0),
                setTimeout(function () {
                    (e.nowPlayingStatu = a.NOW_PLAYING_STATU.END),
                        o.default.getManager(o.GAME_STATU.GAME).gameOver(P.touchTag),
                        e.doToEndLogic();
                }, 1500),
                o.default.createLightEffect(1, v));
        }),
        (v.prototype.lineTo = function (c, v) {
            this._lvManager.ctx_1.lineTo(c, v), this._lvManager.ctx_2.lineTo(c, v);
        }),
        (v.prototype.stroke = function () {
            this._lvManager.ctx_1.stroke(), this._lvManager.ctx_2.stroke();
        }),
        (v.prototype.moveTo = function (c, v) {
            this._lvManager.ctx_1.moveTo(c, v), this._lvManager.ctx_2.moveTo(c, v);
        }),
        (v.prototype.clear = function () {
            this._lvManager.ctx_1.clear(), this._lvManager.ctx_2.clear();
        }),
        (v.prototype.circle = function (c, v, a) {
            this._lvManager.ctx_1.circle(c, v, a), this._lvManager.ctx_2.circle(c, v, a);
        }),
        (v.prototype.arc = function (c, v, a, e, P, t) {
            this._lvManager.ctx_1.arc(c, v, a, e, P, t), this._lvManager.ctx_2.arc(c, v, a, e, P, t);
        }),
        (v.prototype.printData = function () {
            var c = "{ \n";
            (c += "lv: " + o.default.getManager(o.GAME_STATU.GAME)._lv + ",\n"),
                (c += "eP: " + this.printVec(this.ropeEnd.convertToWorldSpaceAR(cc.v2(0, 0)))),
                (c += "sP: " + this.printVec(this.ropeStart.convertToWorldSpaceAR(cc.v2(0, 0)))),
                (c += "array :[");
            for (var v = 0; v < this.columns.length; v++) {
                var a = this.columns[v];
                (c += "{ \n"),
                    (c += "name: '" + ("circle" == a.column.name ? "c" : "g") + "',\n"),
                    (c += "w: '" + a.column.width + "',\n"),
                    (c += "ptP: " + this.printVec(a.preTangentWorldPos)),
                    (c += "cwP: " + this.printVec(a.columnWorldPos)),
                    (c += "swP: " + this.printVec(a.startWorldPos)),
                    (c += "rad: " + a.rad + ",\n"),
                    (c += "}, \n");
            }
            (c += "]}, \n"), console.log(c);
        }),
        (v.prototype.printVec = function (c) {
            var v = this.hintGraphics.node.convertToNodeSpaceAR(c);
            return "cc.v2(" + Math.floor(v.x) + "," + Math.floor(v.y) + ") , \n";
        }),
        (v.prototype.drawLvHint = function (c) {
            var v = this.hintGraphics;
            v.clear();
            var a = n.default.getLvHintMsg(c);
            v.moveTo(a.eP.x, a.eP.y);
            for (var e = a.array.length - 1; e > 0; e--) {
                var P = a.array[e];
                if ("c" == P.name) {
                    if (1 != a.array.length) {
                        var t = P.ptP.sub(P.cwP).normalize(),
                            w = P.ptP.add(t.mul(this.lineWidth / 2));
                        v.lineTo(w.x, w.y);
                    }
                    if (P.rad >= 2 * Math.PI)
                        v.circle(P.cwP.x, P.cwP.y, parseInt(P.w) / 2 + this.lineWidth / 2), v.moveTo(P.ptP.x, P.ptP.y);
                    else {
                        var r = s.default.radOnePointOnCircle(P.swP, P.cwP);
                        v.arc(P.cwP.x, P.cwP.y, parseInt(P.w) / 2 + this.lineWidth / 2, r, r + P.rad, P.rad > 0);
                    }
                    var o = P.swP.sub(P.cwP).normalize(),
                        p = P.swP.add(o.mul(this.lineWidth / 2));
                    v.moveTo(p.x, p.y);
                } else v.lineTo(P.ptP.x, P.ptP.y);
            }
            v.lineTo(a.sP.x, a.sP.y), v.stroke();
        }),
        (v.prototype.clearHint = function () {
            this.hintGraphics.clear();
        }),
        t([i(cc.Node)], v.prototype, "pTouchingNode", void 0),
        t([i(cc.Node)], v.prototype, "pLvNode", void 0),
        t([i(cc.Float)], v.prototype, "lineWidth", void 0),
        t([i(cc.Graphics)], v.prototype, "hintGraphics", void 0),
        t([m], v)
    );
})(cc.Component);
a.default = f;
