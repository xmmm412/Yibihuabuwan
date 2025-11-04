var t = require;
var e = module;
var o = exports;
var _n2,
    i =
        (this && this.__extends) ||
        ((_n2 = function n(t, e) {
            return (_n2 =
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
            _n2(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
                (e.nodeChcekArr = []),
                (e.nodeChcekMaskArr = []),
                (e.onEvent = new cc.Component.EventHandler()),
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
                    var e = t.getLocation(),
                        o = this.node.parent.convertToNodeSpaceAR(e);
                    this.node.position = o;
                }
            }),
            (e.prototype.onTouchMoveCallback = function (t) {
                var e = this;
                if (!s.GameInfo.isGameOver) {
                    var o = t.getLocation(),
                        n = this.node.parent.convertToNodeSpaceAR(o);
                    (this.node.position = n),
                        this.nodeChcekArr.forEach(function (t, o) {
                            e.m_checkRect = e.node.getBoundingBox();
                            var n = t.getBoundingBox();
                            e.m_checkRect.intersects(n)
                                ? (e.m_includeNodeIndexArr.includes(o) ||
                                      (e.m_includeNodeIndexArr.push(o), e.checkCanShowGuide()),
                                  (e.nodeChcekMaskArr[o].active = !1))
                                : (e.nodeChcekMaskArr[o].active = !0);
                        });
                }
            }),
            (e.prototype.onTouchEndCallback = function () {
                s.GameInfo.isGameOver ||
                    (this.checkIsCurStep()
                        ? this.checkAnswer()
                        : (cc.log("未完成"),
                          (this.node.position = this.m_startPos),
                          this.nodeChcekMaskArr.forEach(function (t) {
                              t.active = !0;
                          })));
            }),
            (e.prototype.onTouchCancelCallback = function (t) {
                this.onTouchEndCallback(t);
            }),
            (e.prototype.complete = function () {
                t.prototype.complete.call(this), this.unRegisterTouchEvent();
            }),
            (e.prototype.showGuide = function () {
                for (var e = null, o = 0; o < this.nodeChcekArr.length; o++) {
                    if (!this.m_includeNodeIndexArr.includes(o)) {
                        e = this.nodeChcekArr[o];
                        break;
                    }
                }
                if (e) {
                    t.prototype.showGuide.call(this),
                        this.spineTips.clearTrack(0),
                        this.spineTips.setAnimation(0, "touch2", !0);
                    var n = this.node.parent.convertToWorldSpaceAR(this.m_startPos),
                        i = this.node.parent.convertToNodeSpaceAR(n);
                    (this.spineTips.node.position = i),
                        (this.spineTips.node.parent = this.node.parent),
                        (n = e.parent.convertToWorldSpaceAR(e.position));
                    var c = this.node.parent.convertToNodeSpaceAR(n),
                        r = this.node.position.sub(c).mag() / 300;
                    cc.Tween.stopAllByTarget(this.spineTips.node),
                        cc
                            .tween(this.spineTips.node)
                            .repeatForever(cc.tween().to(r, {position: c}).delay(0.5).to(0, {position: i}))
                            .start();
                }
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
                      this.complete(),
                      this.onEvent && this.onEvent.emit([]))
                    : (cc.log("不是需要操作的对象"),
                      r.default.AudioManager.playLocalEffect(OYHCR_BUNDLE_NAMES.COMMON, "audio/error", !1),
                      (this.node.position = this.m_startPos));
            }),
            (e.prototype.checkIsCurStep = function () {
                return this.m_includeNodeIndexArr.length == this.nodeChcekArr.length;
            }),
            (e.prototype.showNextGuide = function () {
                this.showGuide();
            }),
            c([l({type: cc.Node, tooltip: "拖动终点节点"})], e.prototype, "nodeDestination", void 0),
            c([l({type: [cc.Node], tooltip: "需要检测的节点"})], e.prototype, "nodeChcekArr", void 0),
            c([l({type: [cc.Node], tooltip: "mask节点"})], e.prototype, "nodeChcekMaskArr", void 0),
            c(
                [l({type: cc.Component.EventHandler, tooltip: "拖动完成后事件回调，根据关卡情况使用"})],
                e.prototype,
                "onEvent",
                void 0
            ),
            c([h], e)
        );
    })(a.default);
o.default = u;
