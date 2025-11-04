var t = require;
var e = module;
var o = exports;
var _n11,
    i =
        (this && this.__extends) ||
        ((_n11 = function n(t, e) {
            return (_n11 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (t, e) {
                        t.__proto__ = e;
                    }) ||
                function (t, e) {
                    for (var o in e) {
                        Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                    }
                })(t, e);
        }),
        function (t, e) {
            function o() {
                this.constructor = t;
            }
            _n11(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (t, e, o, n) {
            var i,
                c = arguments.length,
                r = c < 3 ? e : null === n ? (n = Object.getOwnPropertyDescriptor(e, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                r = Reflect.decorate(t, e, o, n);
            else
                for (var s = t.length - 1; s >= 0; s--) {
                    (i = t[s]) && (r = (c < 3 ? i(r) : c > 3 ? i(e, o, r) : i(e, o)) || r);
                }
            return c > 3 && r && Object.defineProperty(e, o, r), r;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var r = t("OyhcrCore"),
    s = t("oyhcrGameDefine"),
    a = t("oyhcrGameEventBase"),
    p = cc._decorator,
    h = p.ccclass,
    l = p.property,
    u = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.map = null),
                (e.scaleTime = null),
                (e.defaultScaling = 1.1),
                (e.minScale = 1),
                (e.maxScale = 3),
                (e.moveOffset = 2),
                (e.increaseRate = 1e4),
                (e.fingerIncreaseRate = 1),
                (e.onEvent = new cc.Component.EventHandler()),
                (e.locked = !1),
                (e.singleTouchCb = null),
                (e.isMoving = !1),
                (e.mapTouchList = []),
                (e.isStrict = !1),
                (e.isOnlyScale = !0),
                (e.inverted = !1),
                (e.scaleAudio = null),
                (e.m_scaleTipAni = null),
                e
            );
        }
        return (
            i(e, t),
            (e.prototype.start = function () {
                this.smoothOperate(this.map, cc.Vec2.ZERO, this.defaultScaling);
            }),
            (e.prototype.canStartMove = function (t) {
                var e = t.getStartLocation(),
                    o = t.getLocation();
                return Math.abs(o.x - e.x) > this.moveOffset || Math.abs(o.y - e.y) > this.moveOffset;
            }),
            (e.prototype.onTouchStartCallback = function () {
                s.GameInfo.isGameOver || (this.scaleAudio && r.default.AudioManager.playEffect(this.scaleAudio, !0));
            }),
            (e.prototype.onTouchMoveCallback = function (t) {
                var e = this;
                if (!s.GameInfo.isGameOver && !this.locked) {
                    var o = t.getTouches();
                    if (
                        (this.isStrict &&
                            (o
                                .filter(function (t) {
                                    var o = cc.v2(t.getStartLocation()),
                                        n = e.node.convertToWorldSpaceAR(cc.Vec2.ZERO);
                                    return cc
                                        .rect(
                                            n.x - e.node.width / 2,
                                            n.y - e.node.height / 2,
                                            e.node.width,
                                            e.node.height
                                        )
                                        .contains(o);
                                })
                                .forEach(function (t) {
                                    0 ===
                                        e.mapTouchList.filter(function (e) {
                                            return e.id === t.getID();
                                        }).length &&
                                        (e.mapTouchList[e.mapTouchList.length] = {id: t.getID(), touch: t});
                                }),
                            (o = this.mapTouchList.map(function (t) {
                                return t.touch;
                            }))),
                        o.length >= 2)
                    ) {
                        this.isMoving = !0;
                        var n,
                            i = o[0],
                            c = o[1],
                            r = cc.v2(i.getDelta()),
                            a = cc.v2(c.getDelta()),
                            p = this.map.convertToNodeSpaceAR(cc.v2(i.getLocation())),
                            h = this.map.convertToNodeSpaceAR(cc.v2(c.getLocation())),
                            l = p.sub(h),
                            u = cc.v2(this.fingerIncreaseRate, this.fingerIncreaseRate),
                            d = r.sub(a).scale(u);
                        n =
                            Math.abs(l.x) > Math.abs(l.y)
                                ? ((l.x + d.x) / l.x) * this.map.scaleX
                                : ((l.y + d.y) / l.y) * this.map.scaleY;
                        var f = h.add(cc.v2(l.x / 2, l.y / 2));
                        this.smoothOperate(this.map, f, n);
                    } else if (1 === o.length && (this.isMoving || this.canStartMove(o[0]))) {
                        this.isMoving = !0;
                        var y = cc.v2(o[0].getDelta());
                        this.dealMove(y, this.map, this.node);
                    }
                }
            }),
            (e.prototype.onTouchEndCallback = function (t) {
                if (!s.GameInfo.isGameOver && !this.locked) {
                    if ((this.isStrict ? this.mapTouchList : t.getTouches()).length <= 1) {
                        if (!this.isMoving) {
                            var e = cc.v2(t.getLocation()),
                                o = this.map.convertToNodeSpaceAR(e);
                            this.dealSelect(o);
                        }
                        this.isMoving = !1;
                    }
                    this.isStrict && this.removeTouchFromContent(t, this.mapTouchList),
                        this.scaleAudio && r.default.AudioManager.stopEffect(this.scaleAudio);
                }
            }),
            (e.prototype.onTouchCancelCallback = function (t) {
                s.GameInfo.isGameOver ||
                    this.locked ||
                    ((this.isStrict ? this.mapTouchList : t.getTouches()).length <= 1 && (this.isMoving = !1),
                    this.isStrict && this.removeTouchFromContent(t, this.mapTouchList),
                    this.scaleAudio && r.default.AudioManager.stopEffect(this.scaleAudio));
            }),
            (e.prototype.removeTouchFromContent = function (t, e) {
                for (
                    var o = t.getTouches().map(function (t) {
                            return t.getID();
                        }),
                        n = e.length - 1;
                    n >= 0;
                    --n
                ) {
                    o.indexOf(e[n].id) > -1 && e.splice(n, 1);
                }
            }),
            (e.prototype.smoothOperate = function (t, e, o) {
                if (this.minScale <= o && o <= this.maxScale) {
                    var n = o - t.scaleX,
                        i = e.scale(cc.v2(n, n)),
                        c = cc.v2(t.x, t.y).sub(i),
                        r = this.fingerIncreaseRate.toString(),
                        s = r.split(".")[1] ? r.split(".")[1].length : 0,
                        a = Math.pow(10, 2 + s);
                    (o = Math.floor(o * a) / a),
                        (t.scale = o),
                        !this.isOnlyScale && this.dealScalePos(c, t),
                        this.checkIsCurStep() &&
                            (this.inverted
                                ? o <= 1.2 * this.minScale && this.checkAnswer()
                                : o >= 0.8 * this.maxScale && this.checkAnswer());
                } else o = cc.misc.clampf(o, this.minScale, this.maxScale);
                cc.isValid(this.scaleTime) && (this.scaleTime.string = Math.floor(100 * o) + "%");
            }),
            (e.prototype.dealScalePos = function (t, e) {
                if (1 === e.scale) t = cc.Vec2.ZERO;
                else {
                    var o = this.node.convertToWorldSpaceAR(t),
                        n = this.node.convertToNodeSpaceAR(o),
                        i = this.calculateEdge(e, this.node, n);
                    i.left > 0 && (t.x -= i.left),
                        i.right > 0 && (t.x += i.right),
                        i.top > 0 && (t.y += i.top),
                        i.bottom > 0 && (t.y -= i.bottom);
                }
                e.position = cc.v3(t.x, t.y, 0);
            }),
            (e.prototype.dealMove = function (t, e, o) {
                if (!this.isOnlyScale) {
                    var n = e.convertToWorldSpaceAR(cc.Vec2.ZERO),
                        i = o.convertToNodeSpaceAR(n);
                    (i.x += t.x), (i.y += t.y);
                    var c = this.calculateEdge(e, o, i);
                    c.left <= 0 && c.right <= 0 && (e.x += t.x), c.top <= 0 && c.bottom <= 0 && (e.y += t.y);
                }
            }),
            (e.prototype.dealSelect = function (t) {
                cc.log("click map on (" + t.x + ", " + t.y + ")"), this.singleTouchCb && this.singleTouchCb(t);
            }),
            (e.prototype.calculateEdge = function (t, e, o) {
                var n = (e.width - t.width * t.scaleX) / 2,
                    i = (e.height - t.height * t.scaleY) / 2;
                return {left: n + o.x, right: n - o.x, top: i - o.y, bottom: i + o.y};
            }),
            (e.prototype.setStrictPattern = function (t) {
                this.isStrict = t;
            }),
            (e.prototype.getStrictPattern = function () {
                return this.isStrict;
            }),
            (e.prototype.complete = function () {
                t.prototype.complete.call(this), this.unRegisterTouchEvent();
            }),
            (e.prototype.showGuide = function () {
                (this.m_scaleTipAni.node.active = !0), this.m_scaleTipAni.play();
            }),
            (e.prototype.hideGuide = function () {
                this.m_scaleTipAni.stop(), (this.m_scaleTipAni.node.active = !0);
            }),
            (e.prototype.checkAnswer = function () {
                this.isAnswer &&
                    (this.complete(),
                    this.onEvent && this.onEvent.emit([]),
                    this.checkCanShowGuide(),
                    this.scaleAudio && r.default.AudioManager.stopEffect(this.scaleAudio));
            }),
            c([l({type: cc.Node, tooltip: "目标节点"})], e.prototype, "map", void 0),
            c([l(cc.Label)], e.prototype, "scaleTime", void 0),
            c([l({tooltip: "图片初始缩放"})], e.prototype, "defaultScaling", void 0),
            c([l({tooltip: "图片缩放最小scale"})], e.prototype, "minScale", void 0),
            c([l({tooltip: "图片缩放最大scale"})], e.prototype, "maxScale", void 0),
            c([l({tooltip: "单点触摸容忍误差"})], e.prototype, "moveOffset", void 0),
            c([l({tooltip: "滚轮缩放比率"})], e.prototype, "increaseRate", void 0),
            c([l({displayName: "双指缩放速率", max: 10, min: 0.001})], e.prototype, "fingerIncreaseRate", void 0),
            c(
                [l({type: cc.Component.EventHandler, tooltip: "缩放完成后事件回调，根据关卡情况使用"})],
                e.prototype,
                "onEvent",
                void 0
            ),
            c([l], e.prototype, "isStrict", void 0),
            c([l], e.prototype, "isOnlyScale", void 0),
            c([l({tooltip: "缩放反转"})], e.prototype, "inverted", void 0),
            c([l(cc.AudioClip)], e.prototype, "scaleAudio", void 0),
            c([l(cc.Animation)], e.prototype, "m_scaleTipAni", void 0),
            c([h], e)
        );
    })(a.default);
o.default = u;
