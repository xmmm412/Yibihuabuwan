var t = require;
var e = module;
var o = exports;
var _n10,
    i =
        (this && this.__extends) ||
        ((_n10 = function n(t, e) {
            return (_n10 =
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
            _n10(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
var r = t("AllGameConfigs"),
    s = t("OyhcrCore"),
    a = t("oyhcrGameDefine"),
    p = t("oyhcrGameEventBase"),
    h = cc._decorator,
    l = h.ccclass,
    u = h.property,
    d = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.nodeDestination = null),
                (e.inverted = !1),
                (e.onEvent = new cc.Component.EventHandler()),
                (e.touchStartAudio = null),
                (e.m_startPos = cc.v3()),
                (e.m_endPos = cc.v3()),
                e
            );
        }
        return (
            i(e, t),
            (e.prototype.initData = function () {
                t.prototype.initData.call(this),
                    (this.m_startPos = this.node.position),
                    (this.m_checkRect = this.node.getBoundingBox()),
                    this.isAnswer &&
                        ((this.m_endPos = this.nodeDestination.position),
                        (this.m_nodeDestinationRect = this.nodeDestination.getBoundingBox()));
            }),
            (e.prototype.onTouchStartCallback = function (t) {
                if (!a.GameInfo.isGameOver) {
                    var e = t.getLocation(),
                        o = this.node.parent.convertToNodeSpaceAR(e);
                    (this.node.position = o),
                        this.touchStartAudio && s.default.AudioManager.playEffect(this.touchStartAudio, !1);
                }
            }),
            (e.prototype.onTouchMoveCallback = function (t) {
                if (!a.GameInfo.isGameOver) {
                    var e = t.getLocation(),
                        o = this.node.parent.convertToNodeSpaceAR(e);
                    this.node.position = o;
                }
            }),
            (e.prototype.onTouchEndCallback = function () {
                a.GameInfo.isGameOver ||
                    (this.checkIsCurStep()
                        ? this.checkAnswer()
                        : (cc.log("前置未完成"), (this.node.position = this.m_startPos)));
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
                var e = this.node.parent.convertToWorldSpaceAR(this.node.position),
                    o = this.node.parent.convertToNodeSpaceAR(e);
                (this.spineTips.node.position = o),
                    (this.spineTips.node.parent = this.node.parent),
                    (e = this.nodeDestination.parent.convertToWorldSpaceAR(this.nodeDestination.position)),
                    this.inverted &&
                        (e = this.nodeDestination.parent.convertToWorldSpaceAR(
                            this.nodeDestination.position.add(
                                cc.v3(
                                    this.nodeDestination.width * this.nodeDestination.scaleX * 0.5 + 40,
                                    -(this.nodeDestination.height * this.nodeDestination.scaleY * 0.5 + 40)
                                )
                            )
                        ));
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
                if (this.isAnswer) {
                    this.m_checkRect = this.node.getBoundingBox();
                    var t = this.m_checkRect.intersects(this.m_nodeDestinationRect);
                    this.inverted
                        ? t
                            ? (cc.log("错误"),
                              (this.node.position = this.m_startPos),
                              s.default.AudioManager.playLocalEffect(r.OYHCR_BUNDLE_NAMES.COMMON, "audio/error", !1))
                            : (cc.log("下一步"),
                              this.complete(),
                              this.onEvent && this.onEvent.emit([]),
                              this.checkCanShowGuide())
                        : t
                        ? (cc.log("下一步"),
                          (this.node.position = this.m_endPos),
                          (this.node.active = !1),
                          (this.nodeDestination.active = !0),
                          this.complete(),
                          this.onEvent && this.onEvent.emit([]),
                          this.checkCanShowGuide())
                        : (cc.log("错误"),
                          s.default.AudioManager.playLocalEffect(r.OYHCR_BUNDLE_NAMES.COMMON, "audio/error", !1),
                          (this.node.position = this.m_startPos));
                } else
                    cc.log("不是需要操作的对象"),
                        s.default.AudioManager.playLocalEffect(r.OYHCR_BUNDLE_NAMES.COMMON, "audio/error", !1),
                        (this.node.position = this.m_startPos);
            }),
            c([u({type: cc.Node, tooltip: "拖动终点节点"})], e.prototype, "nodeDestination", void 0),
            c([u({tooltip: "拖动地点反转"})], e.prototype, "inverted", void 0),
            c(
                [u({type: cc.Component.EventHandler, tooltip: "拖动完成后事件回调，根据关卡情况使用"})],
                e.prototype,
                "onEvent",
                void 0
            ),
            c([u(cc.AudioClip)], e.prototype, "touchStartAudio", void 0),
            c([l], e)
        );
    })(p.default);
o.default = d;
