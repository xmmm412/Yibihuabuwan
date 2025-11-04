var e = require;
var t = module;
var o = exports;
var _n4,
    i =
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
    c =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                c = arguments.length,
                a = c < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (i = e[r]) && (a = (c < 3 ? i(a) : c > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return c > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = cc._decorator,
    r = a.ccclass,
    s = a.property,
    l = e("AqqqCommon"),
    d = e("AqqqBall"),
    u = e("AqqqGameGoods"),
    p = e("AqqqGameSound"),
    f = e("Core"),
    h = e("AllGameConfigs"),
    m = e("LyConcealAdConfig"),
    y = 0,
    g = 0,
    q = 0,
    C = 0,
    v = 0,
    _ = 0,
    A = 0,
    G = 0,
    S = 0,
    N = 0,
    L = !1,
    b = !1,
    w = 0,
    R = !1,
    B = [],
    E = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.drawable = null),
                (t.hint = null),
                (t.drawNum = null),
                (t.lineLeft = null),
                (t.drawEffect = null),
                (t.skinAtlas = null),
                (t.arrPoints = []),
                (t.blockLayer = null),
                (t.dynamicBlock = null),
                (t.effectId = -1),
                (t.enableHint = !1),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                var e = cc.director.getPhysicsManager();
                (e.debugDrawFlags = 0), (e.enabled = !0);
            }),
            (t.prototype.start = function () {
                this.hint.zIndex = 10;
            }),
            (t.prototype.eventOn = function () {
                for (var e = this.dynamicBlock.getComponentsInChildren(cc.RigidBody), t = 0; t < e.length; t++) {
                    e[t].type = cc.RigidBodyType.Static;
                }
                cc.PhysicsAABBQueryCallback.prototype.ReportFixture = function (e) {
                    if ((e.GetBody(), this._isPoint)) {
                        if (e.TestPoint(this._point)) return this._fixtures.push(e), !1;
                    } else this._fixtures.push(e);
                    return !0;
                };
                var o = cc.director.getPhysicsManager(),
                    n = this;
                this.node.on(
                    cc.Node.EventType.TOUCH_MOVE,
                    function (e) {
                        if (!L && !b) {
                            (b = !0), (w = e.getID()), (L = !1);
                            var t = this.convertToNodeSpaceAR(e.getLocation());
                            if (
                                ((y = t.x), (g = t.y), (v = e.getLocationX()), (_ = e.getLocationY()), n.testrect(v, _))
                            ) {
                                (S = 0), N++, (L = !0), (q = y), (C = g), (A = v), (G = _);
                                var o = (s = new cc.Node("newLine" + N)).addComponent(cc.Graphics),
                                    i = s.addComponent(cc.RigidBody);
                                (i.gravityScale = 0),
                                    (i.type = cc.RigidBodyType.Static),
                                    this.addChild(s),
                                    B.push(s),
                                    (o.lineWidth = 12),
                                    (o.lineCap = cc.Graphics.LineCap.ROUND),
                                    o.moveTo(y, g);
                            } else b = !1;
                        }
                        if (
                            L &&
                            w === e.getID() &&
                            0 < l.default.lineLengthLeft &&
                            ((t = this.convertToNodeSpaceAR(e.getLocation())),
                            (y = t.x),
                            (g = t.y),
                            (v = e.getLocationX()),
                            (_ = e.getLocationY()),
                            0 !== this.childrenCount)
                        ) {
                            R = !1;
                            var c = n.wideRaycast(A, G, v, _),
                                a = n.testrect(v, _);
                            if ((a && c) || !R) {
                                var r = Math.sqrt(Math.pow(g - C, 2) + Math.pow(y - q, 2));
                                if (a) {
                                    var s = this.getChildByName("newLine" + N);
                                    if (
                                        (n.effectId != N && ((n.effectId = N), n.playEffect()),
                                        s.getComponent(cc.Graphics).lineTo(y, g),
                                        s.getComponent(cc.Graphics).stroke(),
                                        s.getComponent(cc.Graphics).moveTo(y, g),
                                        10 < r)
                                    ) {
                                        var d = null;
                                        if (r < 13)
                                            ((d = s.addComponent(cc.PhysicsCircleCollider)).offset = cc.v2(y, g)),
                                                (d.radius = 6),
                                                (d.density = 5),
                                                d.apply();
                                        else {
                                            for (var u = r / 13, p = 1; p < u; p++) {
                                                ((d = s.addComponent(cc.PhysicsCircleCollider)).offset = cc.v2(
                                                    q + (12 * p * (y - q)) / r,
                                                    C + (12 * p * (g - C)) / r
                                                )),
                                                    (d.radius = 6),
                                                    (d.density = 5),
                                                    d.apply();
                                            }
                                            ((d = s.addComponent(cc.PhysicsCircleCollider)).offset = cc.v2(y, g)),
                                                (d.radius = 6),
                                                (d.density = 5),
                                                d.apply();
                                        }
                                        (q = y), (C = g), (A = v), (G = _), (S += r), (l.default.lineLengthLeft -= r);
                                    }
                                }
                                var f = l.default.lineLengthLeft / 6666;
                                n.lineLeft.fillRange = f;
                            }
                        }
                    },
                    this.node
                ),
                    this.node.on(
                        cc.Node.EventType.TOUCH_END,
                        function (t) {
                            var o;
                            if (L && w === t.getID()) {
                                var i = this.convertToNodeSpaceAR(t.getLocation());
                                if (
                                    ((y = i.x),
                                    (g = i.y),
                                    0 == S &&
                                        (null !== (o = this.getChildByName("newLine" + N)) &&
                                            o.getComponent(cc.Graphics).clear(),
                                        (b = L = !1)),
                                    0 < S && 0 !== this.childrenCount)
                                ) {
                                    var c = void 0;
                                    ((c = this.getChildByName("newLine" + N)).getComponent(cc.RigidBody).type =
                                        cc.RigidBodyType.Dynamic),
                                        (c.getComponent(cc.RigidBody).gravityScale = 3.5);
                                    var a = n.blockLayer.getChildByName("ball1"),
                                        r = n.blockLayer.getChildByName("ball2");
                                    (a.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                        (r.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                        (e = n.dynamicBlock.getComponentsInChildren(cc.RigidBody));
                                    for (var s = 0; s < e.length; s++) {
                                        e[s].type = cc.RigidBodyType.Dynamic;
                                    }
                                    l.default.drawTaken++,
                                        n._updateLineCountUI(l.default.drawTaken.toString()),
                                        (b = L = !1);
                                }
                            }
                        },
                        this.node
                    ),
                    this.node.on(
                        cc.Node.EventType.TOUCH_CANCEL,
                        function (t) {
                            if (L && w === t.getID() && 0 !== this.childrenCount) {
                                var o = this.getChildByName("newLine" + N);
                                (o.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                    (o.getComponent(cc.RigidBody).gravityScale = 3.5);
                                var i = n.blockLayer.getChildByName("ball1"),
                                    c = n.blockLayer.getChildByName("ball2");
                                (i.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                    (c.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                    (e = n.dynamicBlock.getComponentsInChildren(cc.RigidBody));
                                for (var a = 0; a < e.length; a++) {
                                    e[a].type = cc.RigidBodyType.Dynamic;
                                }
                                l.default.drawTaken++,
                                    n._updateLineCountUI(l.default.drawTaken.toString()),
                                    (b = L = !1);
                            }
                        },
                        this.node
                    ),
                    this.node.on(
                        cc.Node.EventType.TOUCH_START,
                        function (e) {
                            if (!b) {
                                (b = !0), (w = e.getID()), (L = !1), (S = 0), N++;
                                var t = this.convertToNodeSpaceAR(e.getLocation());
                                (y = t.x),
                                    (g = t.y),
                                    (v = e.getLocationX()),
                                    (_ = e.getLocationY()),
                                    o.testAABB(cc.rect(v, _, 6, 6)).length < 1 ? (L = !0) : (b = !1),
                                    (q = y),
                                    (C = g),
                                    (A = v),
                                    (G = _);
                                var n = new cc.Node("newLine" + N),
                                    i = n.addComponent(cc.Graphics),
                                    c = n.addComponent(cc.RigidBody);
                                (c.gravityScale = 0),
                                    (c.type = cc.RigidBodyType.Static),
                                    this.addChild(n),
                                    B.push(n),
                                    (i.lineWidth = 12),
                                    (i.lineCap = cc.Graphics.LineCap.ROUND),
                                    i.moveTo(y, g);
                            }
                        },
                        this.node
                    );
            }),
            (t.prototype.testrect = function (e, t) {
                var o = cc.director.getPhysicsManager();
                return (
                    null == o.testPoint(cc.v2(e - 6, t - 6)) &&
                    null == o.testPoint(cc.v2(e - 6, t + 6)) &&
                    null == o.testPoint(cc.v2(e + 6, t - 6)) &&
                    null == o.testPoint(cc.v2(e + 6, t + 6))
                );
            }),
            (t.prototype.wideRaycast = function (e, t, o, n) {
                var i = cc.director.getPhysicsManager(),
                    c = Math.sqrt(Math.pow(o - e, 2) + Math.pow(n - t, 2)),
                    a = (6 * -(n - t)) / c,
                    r = (6 * (o - e)) / c,
                    s = i.rayCast(cc.v2(e - a, t - r), cc.v2(o - a, n - r), cc.RayCastType.All);
                if (0 < s.length)
                    for (var l = 0; l < s.length; l++) {
                        s[l].collider.node.name != "newLine" + N && (R = !0);
                    }
                var d = i.rayCast(cc.v2(e + a, t + r), cc.v2(o + a, n + r), cc.RayCastType.All);
                if (0 < d.length)
                    for (l = 0; l < d.length; l++) {
                        d[l].collider.node.name != "newLine" + N && (R = !0);
                    }
                return s.length < 1 && d.length < 1;
            }),
            (t.prototype.internalTest = function (e, t) {
                return !cc.Intersection.rectPolygon(cc.rect(e - 6, t - 6, 12, 12), this.arrPoints);
            }),
            (t.prototype.eventOn1 = function () {
                for (
                    var e = this,
                        t = cc.director.getPhysicsManager(),
                        o = this.dynamicBlock.getComponentsInChildren(cc.RigidBody),
                        n = 0;
                    n < o.length;
                    n++
                ) {
                    o[n].type = cc.RigidBodyType.Static;
                }
                this.node.on(cc.Node.EventType.TOUCH_START, function (o) {
                    if (!b) {
                        (b = !0), (w = o.getID()), (L = !1), (S = 0), N++;
                        var n = e.node.convertToNodeSpaceAR(o.getLocation());
                        (y = n.x),
                            (g = n.y),
                            (v = o.getLocationX()),
                            (_ = o.getLocationY()),
                            t.testAABB(cc.rect(v, _, 6, 6)).length < 1 ? (L = !0) : (b = !1),
                            (q = y),
                            (C = g),
                            (A = v),
                            (G = _);
                        var i = new cc.Node("newLine" + N),
                            c = i.addComponent(cc.Graphics),
                            a = i.addComponent(cc.RigidBody);
                        (a.gravityScale = 0),
                            (a.type = cc.RigidBodyType.Static),
                            e.node.addChild(i),
                            B.push(i),
                            (c.lineWidth = 12),
                            (c.lineCap = cc.Graphics.LineCap.ROUND),
                            c.moveTo(y, g);
                    }
                }),
                    this.node.on(cc.Node.EventType.TOUCH_MOVE, function (t) {
                        if (!L && !b) {
                            (b = !0), (w = t.getID()), (L = !1);
                            var o = e.node.convertToNodeSpaceAR(t.getLocation());
                            if (
                                ((y = o.x), (g = o.y), (v = t.getLocationX()), (_ = t.getLocationY()), e.testrect(v, _))
                            ) {
                                (S = 0), N++, (L = !0), (q = y), (C = g), (A = v), (G = _);
                                var n = (r = new cc.Node("newLine" + N)).addComponent(cc.Graphics),
                                    i = r.addComponent(cc.RigidBody);
                                (i.gravityScale = 0),
                                    (i.type = cc.RigidBodyType.Static),
                                    e.node.addChild(r),
                                    B.push(r),
                                    (n.lineWidth = 12),
                                    (n.lineCap = cc.Graphics.LineCap.ROUND),
                                    n.moveTo(y, g);
                            } else b = !1;
                        }
                        if (
                            L &&
                            w === t.getID() &&
                            0 < l.default.lineLengthLeft &&
                            ((o = e.node.convertToNodeSpaceAR(t.getLocation())),
                            (y = o.x),
                            (g = o.y),
                            (v = t.getLocationX()),
                            (_ = t.getLocationY()),
                            0 !== e.node.childrenCount)
                        ) {
                            R = !1;
                            var c = e.wideRaycast(A, G, v, _),
                                a = e.testrect(v, _) && e.internalTest(y, g);
                            if ((a && c) || !R) {
                                var r,
                                    s = Math.sqrt(Math.pow(g - C, 2) + Math.pow(y - q, 2));
                                a &&
                                    ((r = e.node.getChildByName("newLine" + N)).getComponent(cc.Graphics).lineTo(y, g),
                                    r.getComponent(cc.Graphics).stroke(),
                                    r.getComponent(cc.Graphics).moveTo(y, g),
                                    10 < s &&
                                        (e.arrPoints.push(cc.v2(y, g)),
                                        (q = y),
                                        (C = g),
                                        (A = v),
                                        (G = _),
                                        (S += s),
                                        (l.default.lineLengthLeft -= s)));
                                var d = l.default.lineLengthLeft / 6666;
                                e.lineLeft.fillRange = d;
                            }
                        }
                    }),
                    this.node.on(cc.Node.EventType.TOUCH_END, function (t) {
                        var n;
                        if (L && w === t.getID()) {
                            var i = e.node.convertToNodeSpaceAR(t.getLocation());
                            if (
                                ((y = i.x),
                                (g = i.y),
                                0 == S &&
                                    (null !== (n = e.node.getChildByName("newLine" + N)) &&
                                        n.getComponent(cc.Graphics).clear(),
                                    (b = L = !1)),
                                0 < S && 0 !== e.node.childrenCount)
                            ) {
                                var c = e.node.getChildByName("newLine" + N);
                                (c.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                    (c.getComponent(cc.RigidBody).gravityScale = 3.5),
                                    e.createPolygonCollider(c);
                                var a = e.blockLayer.getChildByName("ball1"),
                                    r = e.blockLayer.getChildByName("ball2");
                                (a.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                    (r.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic),
                                    (o = e.dynamicBlock.getComponentsInChildren(cc.RigidBody));
                                for (var s = 0; s < o.length; s++) {
                                    o[s].type = cc.RigidBodyType.Dynamic;
                                }
                                l.default.drawTaken++,
                                    e._updateLineCountUI(l.default.drawTaken.toString()),
                                    (b = L = !1);
                            }
                        }
                        e.arrPoints.splice(0, e.arrPoints.length);
                    }),
                    this.node.on(cc.Node.EventType.TOUCH_CANCEL, function () {});
            }),
            (t.prototype.createPolygonCollider = function (e) {
                for (var t = [], o = [], n = 0; n < this.arrPoints.length - 1; n++) {
                    var i = this.arrPoints[n],
                        c = this.arrPoints[n + 1],
                        a = Math.sqrt(Math.pow(c.x - i.x, 2) + Math.pow(c.y - i.y, 2)),
                        r = (3 * -(c.y - i.y)) / a,
                        s = (3 * (c.x - i.x)) / a;
                    t.push(cc.v2(i.x + r, i.y + s)),
                        o.push(cc.v2(i.x - r, i.y - s)),
                        n == this.arrPoints.length - 2 &&
                            (t.push(cc.v2(c.x + r, c.y + s)), o.push(cc.v2(c.x - r, c.y - s)));
                }
                o.reverse();
                var l = e.addComponent(cc.PhysicsPolygonCollider);
                (l.points = t.concat(o)), (l.density = 5), l.apply();
            }),
            (t.prototype.setBlockLayer = function (e) {
                var t = this;
                f.Core.ResLoader.load(
                    h.AQQQ_BUNDLE_NAMES.MAP,
                    "hints/" + (parseInt(l.default.currentLvlNum) + 1e3).toString(),
                    function (e) {
                        t.hint.getComponent(cc.Sprite).spriteFrame = e;
                    },
                    cc.SpriteFrame
                ),
                    this.blockLayer && (this.blockLayer.destroy(), (this.dynamicBlock = null)),
                    (this.blockLayer = e),
                    (this.dynamicBlock = this.blockLayer.getChildByName("dynamicBlock"));
                for (var o = 0; o < this.dynamicBlock.childrenCount; o++) {
                    "circleStatic" == this.dynamicBlock.children[o].name
                        ? (this.dynamicBlock.children[o].color = cc.color(0, 0, 0).fromHEX("#92DDD1"))
                        : (this.dynamicBlock.children[o].color = cc.color(0, 0, 0).fromHEX("#74A804"));
                }
                this.node.addChild(e), (this.blockLayer.active = !0), this.preHandle(), this.eventOn();
            }),
            (t.prototype.clear = function () {
                for (var e = 0; e < B.length; e++) {
                    B[e].destroy();
                }
                B.splice(0, B.length),
                    (this.hint.active = !1),
                    (this.enableHint = !1),
                    this.blockLayer && this.blockLayer.destroy(),
                    (this.blockLayer = null),
                    (this.dynamicBlock = null),
                    (l.default.lineLengthLeft = 6666),
                    (l.default.drawTaken = 0),
                    this._updateLineCountUI(l.default.drawTaken.toString()),
                    (this.lineLeft.fillRange = 1),
                    (cc.director.getPhysicsManager().enabled = !0);
            }),
            (t.prototype._updateLineCountUI = function (e) {
                this.drawNum.string = e;
            }),
            (t.prototype.preHandle = function () {
                var e = this.blockLayer.getChildByName("ball1"),
                    t = this.blockLayer.getChildByName("ball2");
                (e.color = cc.color(255, 255, 255)),
                    (t.color = cc.color(255, 255, 255)),
                    (e.getComponent(cc.Sprite).spriteFrame = this.skinAtlas.getSpriteFrame(
                        "skin" + u.AqqqGameGoods.getCurrSkin() + "_1"
                    )),
                    (t.getComponent(cc.Sprite).spriteFrame = this.skinAtlas.getSpriteFrame(
                        "skin" + u.AqqqGameGoods.getCurrSkin() + "_2"
                    )),
                    (e.group = "aqqqBall"),
                    (t.group = "aqqqBall"),
                    e.addComponent(d.default),
                    t.addComponent(d.default);
            }),
            (t.prototype.showHint = function () {
                var e = this;
                this.hint.active
                    ? (this.hint.active = !1)
                    : this.enableHint
                    ? (this.hint.active = !0)
                    : f.Core.PlatformCtrl.openConcealAd(
                          m.LyConcealAdConfig.all_video,
                          function (t) {
                              t
                                  ? ((e.enableHint = !0), (e.hint.active = !0))
                                  : l.default.showToast("需要看完视频才能查看提示哦！");
                          },
                          function () {
                              l.default.showToast("暂时没有视频哦！");
                          }
                      );
            }),
            (t.prototype.hideHint = function () {
                (this.hint.active = !1), (cc.find("Canvas/guide").active = !1);
            }),
            (t.prototype.changeSkin = function (e) {
                var t = this.blockLayer.getChildByName("ball1"),
                    o = this.blockLayer.getChildByName("ball2");
                (t.getComponent(cc.Sprite).spriteFrame = this.skinAtlas.getSpriteFrame("skin" + e + "_1")),
                    (o.getComponent(cc.Sprite).spriteFrame = this.skinAtlas.getSpriteFrame("skin" + e + "_2"));
            }),
            (t.prototype.playEffect = function () {
                p.AqqqGameSound.playEffect(this.drawEffect);
            }),
            c([s(cc.Graphics)], t.prototype, "drawable", void 0),
            c([s(cc.Node)], t.prototype, "hint", void 0),
            c([s(cc.Label)], t.prototype, "drawNum", void 0),
            c([s(cc.Sprite)], t.prototype, "lineLeft", void 0),
            c([s({type: cc.AudioClip})], t.prototype, "drawEffect", void 0),
            c([s(cc.SpriteAtlas)], t.prototype, "skinAtlas", void 0),
            c([r], t)
        );
    })(cc.Component);
o.default = E;
