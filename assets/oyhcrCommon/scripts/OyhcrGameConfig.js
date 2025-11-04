var e = require;
var t = module;
var r = exports;
var n =
        (this && this.__awaiter) ||
        function (e, t, r, n) {
            return new (r || (r = Promise))(function (i, a) {
                function o(e) {
                    try {
                        c(n.next(e));
                    } catch (t) {
                        a(t);
                    }
                }
                function s(e) {
                    try {
                        c(n.throw(e));
                    } catch (t) {
                        a(t);
                    }
                }
                function c(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                          t instanceof r
                              ? t
                              : new r(function (e) {
                                    e(t);
                                })).then(o, s);
                }
                c((n = n.apply(e, t || [])).next());
            });
        },
    i =
        (this && this.__generator) ||
        function (e, t) {
            var r,
                n,
                i,
                a,
                o = {
                    label: 0,
                    sent: function sent() {
                        if (1 & i[0]) throw i[1];
                        return i[1];
                    },
                    trys: [],
                    ops: []
                };
            return (
                (a = {next: s(0), throw: s(1), return: s(2)}),
                "function" == typeof Symbol &&
                    (a[Symbol.iterator] = function () {
                        return this;
                    }),
                a
            );
            function s(e) {
                return function (t) {
                    return c([e, t]);
                };
            }
            function c(a) {
                if (r) throw new TypeError("Generator is already executing.");
                for (; o; ) {
                    try {
                        if (
                            ((r = 1),
                            n &&
                                (i =
                                    2 & a[0]
                                        ? n.return
                                        : a[0]
                                        ? n.throw || ((i = n.return) && i.call(n), 0)
                                        : n.next) &&
                                !(i = i.call(n, a[1])).done)
                        )
                            return i;
                        switch (((n = 0), i && (a = [2 & a[0], i.value]), a[0])) {
                            case 0:
                            case 1:
                                i = a;
                                break;
                            case 4:
                                return o.label++, {value: a[1], done: !1};
                            case 5:
                                o.label++, (n = a[1]), (a = [0]);
                                continue;
                            case 7:
                                (a = o.ops.pop()), o.trys.pop();
                                continue;
                            default:
                                if (!(i = (i = o.trys).length > 0 && i[i.length - 1]) && (6 === a[0] || 2 === a[0])) {
                                    o = 0;
                                    continue;
                                }
                                if (3 === a[0] && (!i || (a[1] > i[0] && a[1] < i[3]))) {
                                    o.label = a[1];
                                    break;
                                }
                                if (6 === a[0] && o.label < i[1]) {
                                    (o.label = i[1]), (i = a);
                                    break;
                                }
                                if (i && o.label < i[2]) {
                                    (o.label = i[2]), o.ops.push(a);
                                    break;
                                }
                                i[2] && o.ops.pop(), o.trys.pop();
                                continue;
                        }
                        a = t.call(e, o);
                    } catch (s) {
                        (a = [6, s]), (n = 0);
                    } finally {
                        r = i = 0;
                    }
                }
                if (5 & a[0]) throw a[1];
                return {value: a[0] ? a[1] : void 0, done: !0};
            }
        };
Object.defineProperty(r, "__esModule", {value: !0});
var a = (function () {
    function e() {}
    return (
        (e.init = function () {
            var e = this;
            return new Promise(function (t) {
                return n(e, void 0, void 0, function () {
                    return i(this, function () {
                        return cc.log("【start load conf】"), cc.log("【end load conf】"), t(!0), [2];
                    });
                });
            });
        }),
        (e.getLevelInfo = function (t) {
            var r = t - 1;
            return e.ALL_LEVEL_INFO[r];
        }),
        (e.getTaskInfo = function (t, r) {
            var n = e.ALL_TASK_INFO[t];
            if (!n) return null;
            for (var i = null, a = 0; a < n.length; a++) {
                var o = n[a];
                if (o.id == r) {
                    i = o;
                    break;
                }
            }
            return i;
        }),
        (e.MAX_LEVEL = 100),
        (e.EXPEND_RETRY_POWER = -3),
        (e.VIDEO_GOLD_REWARD = 100),
        (e.SHARE_GOLD_REWARD = 20),
        (e.FIRST_LOGIN_GOLD_REWARD = 100),
        (e.SHARE_SCREEN_GOLD_REWARD = 500),
        (e.FLOW_GOLD_REWARD = 1e3),
        (e.WIN_GOLD_REWARD = 200),
        (e.FAIL_GOLD_REWARD = 100),
        (e.GOLD_MULTIPLE_REWARD = 2),
        (e.MAX_POWER = 30),
        (e.NOMAL_REWARD = 1),
        (e.VIDEO_REWARD = 6),
        (e.EXPEND_POWER = -3),
        (e.BBX_VIDEO_ICON_TYPE = 0),
        (e.ALL_LEVEL_INFO = []),
        (e.SHOP_GOODS_INFO = {}),
        (e.ALL_SKILL_LV_INFO = []),
        (e.ALL_TASK_INFO = []),
        (e.showTipsPanelDelay = 25),
        (e.isShowChallengePanel = !0),
        (e.isShowTipsPanel = !0),
        (e.MaxMissBtnTimes = 1),
        (e.CurrMissBtnTimes = 0),
        (e.ChallengeLevelInterval = 0),
        e
    );
})();
r.default = a;
