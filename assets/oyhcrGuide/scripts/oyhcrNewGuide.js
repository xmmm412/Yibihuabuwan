var t = require;
var e = module;
var o = exports;
var _r,
    n =
        (this && this.__extends) ||
        ((_r = function r(t, e) {
            return (_r =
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
            _r(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (t, e, o, r) {
            var n,
                i = arguments.length,
                s = i < 3 ? e : null === r ? (r = Object.getOwnPropertyDescriptor(e, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                s = Reflect.decorate(t, e, o, r);
            else
                for (var c = t.length - 1; c >= 0; c--) {
                    (n = t[c]) && (s = (i < 3 ? n(s) : i > 3 ? n(e, o, s) : n(e, o)) || s);
                }
            return i > 3 && s && Object.defineProperty(e, o, s), s;
        },
    s =
        (this && this.__awaiter) ||
        function (t, e, o, r) {
            return new (o || (o = Promise))(function (n, i) {
                function s(t) {
                    try {
                        a(r.next(t));
                    } catch (e) {
                        i(e);
                    }
                }
                function c(t) {
                    try {
                        a(r.throw(t));
                    } catch (e) {
                        i(e);
                    }
                }
                function a(t) {
                    var e;
                    t.done
                        ? n(t.value)
                        : ((e = t.value),
                          e instanceof o
                              ? e
                              : new o(function (t) {
                                    t(e);
                                })).then(s, c);
                }
                a((r = r.apply(t, e || [])).next());
            });
        },
    c =
        (this && this.__generator) ||
        function (t, e) {
            var o,
                r,
                n,
                i,
                s = {
                    label: 0,
                    sent: function sent() {
                        if (1 & n[0]) throw n[1];
                        return n[1];
                    },
                    trys: [],
                    ops: []
                };
            return (
                (i = {next: c(0), throw: c(1), return: c(2)}),
                "function" == typeof Symbol &&
                    (i[Symbol.iterator] = function () {
                        return this;
                    }),
                i
            );
            function c(t) {
                return function (e) {
                    return a([t, e]);
                };
            }
            function a(i) {
                if (o) throw new TypeError("Generator is already executing.");
                for (; s; ) {
                    try {
                        if (
                            ((o = 1),
                            r &&
                                (n =
                                    2 & i[0]
                                        ? r.return
                                        : i[0]
                                        ? r.throw || ((n = r.return) && n.call(r), 0)
                                        : r.next) &&
                                !(n = n.call(r, i[1])).done)
                        )
                            return n;
                        switch (((r = 0), n && (i = [2 & i[0], n.value]), i[0])) {
                            case 0:
                            case 1:
                                n = i;
                                break;
                            case 4:
                                return s.label++, {value: i[1], done: !1};
                            case 5:
                                s.label++, (r = i[1]), (i = [0]);
                                continue;
                            case 7:
                                (i = s.ops.pop()), s.trys.pop();
                                continue;
                            default:
                                if (!(n = (n = s.trys).length > 0 && n[n.length - 1]) && (6 === i[0] || 2 === i[0])) {
                                    s = 0;
                                    continue;
                                }
                                if (3 === i[0] && (!n || (i[1] > n[0] && i[1] < n[3]))) {
                                    s.label = i[1];
                                    break;
                                }
                                if (6 === i[0] && s.label < n[1]) {
                                    (s.label = n[1]), (n = i);
                                    break;
                                }
                                if (n && s.label < n[2]) {
                                    (s.label = n[2]), s.ops.push(i);
                                    break;
                                }
                                n[2] && s.ops.pop(), s.trys.pop();
                                continue;
                        }
                        i = e.call(t, s);
                    } catch (c) {
                        (i = [6, c]), (r = 0);
                    } finally {
                        o = n = 0;
                    }
                }
                if (5 & i[0]) throw i[1];
                return {value: i[0] ? i[1] : void 0, done: !0};
            }
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = t("Core"),
    u = t("HollowOut"),
    l = t("TouchBlocker"),
    h = t("OyhcrCore"),
    p = t("OyhcrUserInfo"),
    f = cc._decorator,
    d = f.ccclass,
    v = f.property,
    _ = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (
                (e.hollowOut = null),
                (e.touchBlocker = null),
                (e.touchNode = null),
                (e.nodeRole = null),
                (e.lbTips = null),
                (e.spKuang = null),
                (e.spKuangArr = []),
                (e.animDuration = 0),
                (e.m_step = 0),
                (e.m_callBack = null),
                (e.m_options = null),
                (e.m_onTouchStartCallback = null),
                (e.m_onTouchEndCallback = null),
                e
            );
        }
        return (
            n(e, t),
            (e.prototype.onLoad = function () {
                this.registerEvent();
            }),
            (e.prototype.onDestroy = function () {
                this.unregisterEvent();
            }),
            (e.prototype.registerEvent = function () {
                h.default.EventManager.on("newGudie_createGuideBtn", this.createGuideBtn, this),
                    h.default.EventManager.on("newGudie_showStep", this.showStep, this),
                    h.default.EventManager.on("newGudie_removeNewGuide", this.removeNewGuide, this);
            }),
            (e.prototype.unregisterEvent = function () {
                h.default.EventManager.off("newGudie_createGuideBtn", this.createGuideBtn, this),
                    h.default.EventManager.off("newGudie_showStep", this.showStep, this),
                    h.default.EventManager.off("newGudie_removeNewGuide", this.removeNewGuide, this);
            }),
            (e.prototype.start = function () {}),
            (e.prototype.reset = function () {
                (this.hollowOut.node.active = !0), this.hollowOut.nodeSize(), this.touchBlocker.passAll();
            }),
            (e.prototype.createGuideBtn = function (t, e) {
                return (
                    void 0 === e && (e = !1),
                    s(this, void 0, void 0, function () {
                        var o, r, n, i, s;
                        return c(this, function (c) {
                            switch (c.label) {
                                case 0:
                                    return t
                                        ? ((o = t.node),
                                          cc.isValid(o) && cc.isValid(o.parent)
                                              ? ((r = t.offSetX || 10),
                                                (n = t.offSetY || 10),
                                                this.hollowOut.nodeSize(),
                                                this.touchBlocker.blockAll(),
                                                (i = o.parent.convertToWorldSpaceAR(o.getPosition())),
                                                (s = this.node.convertToNodeSpaceAR(i)),
                                                e ? [4, this.hollowOut.circleTo(0.2, cc.v2(s.x, s.y), 65)] : [3, 2])
                                              : [2])
                                        : [2];
                                case 1:
                                    return c.sent(), [3, 4];
                                case 2:
                                    return [
                                        4,
                                        this.hollowOut.rectTo(0.2, cc.v2(s.x, s.y), o.width + r, o.height + n, 5, 5)
                                    ];
                                case 3:
                                    c.sent(), (c.label = 4);
                                case 4:
                                    return (
                                        (this.touchNode.x = s.x),
                                        (this.touchNode.y = s.y),
                                        (this.spKuang.node.x = s.x),
                                        (this.spKuang.node.y = s.y),
                                        (this.touchNode.active = !0),
                                        (this.spKuang.node.active = !0),
                                        this.touchBlocker.setTarget(o),
                                        [2]
                                    );
                            }
                        });
                    })
                );
            }),
            (e.prototype.init = function (t) {
                this.hollowOut.reset(), (this.m_options = t), t.step && this.showStep(t.step, t);
            }),
            (e.prototype.removeNewGuide = function () {
                var t = this,
                    e = this.m_step;
                this.m_callBack && this.m_callBack(),
                    (this.m_callBack = null),
                    (this.m_options = null),
                    h.default.OyhcrPlatformManager.trackEvent(
                        h.default.OyhcrPlatformConfig.REPORT_KEY.GAME_NEW_USER_GUIDE,
                        {step: this.m_step}
                    ),
                    4 == e
                        ? h.default.EventManager.emit("store_showGuide", 1, 5)
                        : 5 == e
                        ? ((this.m_step = 6),
                          p.default.finishNewUserGuide(),
                          (this.lbTips.string = "非常好，加油，我们距离全球汽车业霸主只差98步了！"),
                          (this.touchNode.active = !1),
                          (this.spKuang.node.active = !1),
                          this.hollowOut.nodeSize(),
                          this.scheduleOnce(function () {
                              h.default.OyhcrPlatformManager.trackEvent(
                                  h.default.OyhcrPlatformConfig.REPORT_KEY.GAME_NEW_USER_GUIDE,
                                  {step: t.m_step}
                              ),
                                  h.default.OyhcrPlatformManager.trackEvent(
                                      h.default.OyhcrPlatformConfig.REPORT_KEY.GAME_UNLOCK_STORE,
                                      {storeIndex: 1}
                                  ),
                                  h.default.EventManager.emit("homeView_finishNewUserGuide"),
                                  h.default.EventManager.emit("customerManager_startCreateCustomer", 1),
                                  t.hide();
                          }, 2))
                        : 6 != this.m_step && this.hide();
            }),
            (e.prototype.showStep = function (t, e) {
                var o = this;
                switch (
                    (void 0 === e && (e = null),
                    e && (this.m_callBack = e.callBack),
                    (this.m_step = t),
                    (this.nodeRole.active = !0),
                    (this.spKuang.node.active = !1),
                    t)
                ) {
                    case 1:
                        (this.nodeRole.x = -250),
                            (this.lbTips.string = "终于开店营业了！来看下第一位顾客要买什么车。"),
                            this.hollowOut.rectTo(0, cc.v2(0, 0), 0, 0, 0, 0),
                            this.touchBlocker.blockAll(),
                            this.touchBlocker.setTarget(this.node),
                            h.default.EventManager.emit("customerManager_startCreateCustomer", 1, !0);
                        break;
                    case 2:
                        (this.nodeRole.x = -300),
                            (this.lbTips.string = "点击订单可直接接收，也可以等待服务员去自动接收。"),
                            (this.spKuang.spriteFrame = this.spKuangArr[0]),
                            this.scheduleOnce(function () {
                                o.createGuideBtn(e, !0);
                            }, 0.2);
                        break;
                    case 3:
                        (this.nodeRole.x = -300),
                            (this.lbTips.string = "长按工程师区域可以加快工程师工作速度！"),
                            (this.spKuang.spriteFrame = this.spKuangArr[1]),
                            (this.m_onTouchStartCallback = e.onTouchStartCallback),
                            (this.m_onTouchEndCallback = e.onTouchEndCallback),
                            this.scheduleOnce(function () {
                                o.createGuideBtn(e);
                            }, 0.2);
                        break;
                    case 4:
                        (this.nodeRole.x = -300),
                            (this.lbTips.string = "收集20颗星星，可以触发热卖状态，赚取更多钱！"),
                            (this.spKuang.spriteFrame = this.spKuangArr[0]),
                            this.scheduleOnce(function () {
                                o.createGuideBtn(e, !0);
                            }, 0.2);
                        break;
                    case 5:
                        (this.nodeRole.x = -300),
                            (this.lbTips.string = "客人虽然会自动到来，但点击发传单可以加速顾客的到来。"),
                            (this.spKuang.spriteFrame = this.spKuangArr[0]),
                            this.scheduleOnce(function () {
                                o.createGuideBtn(e, !0);
                            }, 0.2);
                }
            }),
            i([v(u.default)], e.prototype, "hollowOut", void 0),
            i([v(l.default)], e.prototype, "touchBlocker", void 0),
            i([v(cc.Node)], e.prototype, "touchNode", void 0),
            i([v(cc.Node)], e.prototype, "nodeRole", void 0),
            i([v(cc.Label)], e.prototype, "lbTips", void 0),
            i([v(cc.Sprite)], e.prototype, "spKuang", void 0),
            i([v([cc.SpriteFrame])], e.prototype, "spKuangArr", void 0),
            i([d], e)
        );
    })(a.Core.PopupBase);
o.default = _;
