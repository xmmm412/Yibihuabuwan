var t = require;
var e = module;
var o = exports;
var _n5,
    i =
        (this && this.__extends) ||
        ((_n5 = function n(t, e) {
            return (_n5 =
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
            _n5(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
                (e.nodeDestination = null),
                (e.nodeClock = null),
                (e.m_startPos = cc.v3()),
                (e.m_endPos = cc.v3()),
                (e.m_includeNodeIndexArr = []),
                e
            );
        }
        return (
            i(e, t),
            (e.prototype.initData = function () {
                t.prototype.initData.call(this),
                    (this.m_startPos = this.node.position),
                    (this.m_checkRect = this.node.getBoundingBox()),
                    (this.m_includeNodeIndexArr = []),
                    this.isAnswer &&
                        ((this.m_endPos = this.nodeDestination.position),
                        (this.m_nodeDestinationRect = this.nodeDestination.getBoundingBox()));
            }),
            (e.prototype.onTouchStartCallback = function (t) {
                if (!s.GameInfo.isGameOver) {
                    var e = t.getLocation();
                    e = this.node.convertToNodeSpaceAR(e);
                }
            }),
            (e.prototype.onTouchMoveCallback = function (t) {
                if (!s.GameInfo.isGameOver) {
                    var e = t.getLocation();
                    if (((e = this.node.convertToNodeSpaceAR(e)), this.nodeClock.getBoundingBox().contains(e))) {
                        var o = e.sub(cc.v2(this.nodeClock.position)).signAngle(cc.v2(1, 0)),
                            n = cc.misc.radiansToDegrees(o);
                        this.nodeClock.angle = 90 - n;
                    }
                }
            }),
            (e.prototype.onTouchEndCallback = function () {
                s.GameInfo.isGameOver || (this.checkIsCurStep() ? this.checkAnswer() : cc.log("未完成"));
            }),
            (e.prototype.onTouchCancelCallback = function (t) {
                this.onTouchEndCallback(t);
            }),
            (e.prototype.complete = function () {
                t.prototype.complete.call(this), this.unRegisterTouchEvent();
            }),
            (e.prototype.showGuide = function () {
                t.prototype.showGuide.call(this),
                    this.spineTips.clearTrack(0),
                    this.spineTips.setAnimation(0, "touch2", !0);
                var e = this.node.parent.convertToWorldSpaceAR(this.m_startPos),
                    o = this.node.parent.convertToNodeSpaceAR(e);
                (this.spineTips.node.position = o),
                    (this.spineTips.node.parent = this.node.parent),
                    (e = this.nodeDestination.parent.convertToWorldSpaceAR(this.nodeDestination.position));
                var n = this.node.parent.convertToNodeSpaceAR(e),
                    i = this.node.position.sub(n).mag() / 300;
                cc.Tween.stopAllByTarget(this.spineTips.node),
                    cc
                        .tween(this.spineTips.node)
                        .repeatForever(cc.tween().to(i, {position: n}).delay(0.5).to(0, {position: o}))
                        .start();
            }),
            (e.prototype.hideGuide = function () {
                t.prototype.hideGuide.call(this),
                    this.spineTips.clearTracks(),
                    cc.Tween.stopAllByTarget(this.spineTips.node),
                    (this.spineTips.node.parent = this.node);
            }),
            (e.prototype.checkAnswer = function () {
                this.isAnswer
                    ? (cc.log("下一步"),
                      (this.node.position = this.m_endPos),
                      (this.node.active = !1),
                      (this.nodeDestination.active = !0),
                      this.complete())
                    : (cc.log("不是需要操作的对象"),
                      r.default.AudioManager.playLocalEffect(OYHCR_BUNDLE_NAMES.COMMON, "audio/error", !1),
                      (this.node.position = this.m_startPos));
            }),
            (e.prototype.checkIsCurStep = function () {
                return !0;
            }),
            c([l({type: cc.Node, tooltip: "拖动终点节点"})], e.prototype, "nodeDestination", void 0),
            c([l(cc.Node)], e.prototype, "nodeClock", void 0),
            c([h], e)
        );
    })(a.default);
o.default = u;
