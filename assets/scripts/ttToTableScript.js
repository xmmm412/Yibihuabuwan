var e = require;
var t = module;
var o = exports;
var _n23,
    i =
        (this && this.__extends) ||
        ((_n23 = function n(e, t) {
            return (_n23 =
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
            _n23(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                r = arguments.length,
                a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("PlaformConfig"),
    s = e("Core"),
    c = e("ttConstant"),
    l = e("ttUtils"),
    u = cc._decorator,
    f = u.ccclass,
    d =
        (u.property,
        (function (e) {
            function t() {
                var t = (null !== e && e.apply(this, arguments)) || this;
                return (t._isRegisterEvent = !1), t;
            }
            return (
                i(t, e),
                (t.prototype.start = function () {
                    if (s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.TouTiaoGame) {
                        var e = this;
                        window.tt.checkShortcut({
                            success: function success(t) {
                                console.log("检查快捷方式", t.status.exist),
                                    (c.ttConstant.ifZhuo = t.status.exist),
                                    (c.ttConstant.ttZhuo = !t.status.exist),
                                    (e.node.active = !t.status.exist);
                            },
                            fail: function fail(t) {
                                (e.node.active = !1),
                                    (c.ttConstant.ttZhuo = !1),
                                    console.log("检查快捷方式失败", t.errMsg);
                            }
                        });
                        var t = this.node.parent.convertToWorldSpaceAR(this.node.getPosition()),
                            o = t.x - this.node.width / 2,
                            n = t.x + this.node.width / 2,
                            i = t.y - this.node.height / 2,
                            r = t.y + this.node.height / 2,
                            u = 0,
                            f = 0;
                        window.tt.getSystemInfo({
                            success: function success(t) {
                                (u = t.screenWidth),
                                    (f = t.screenHeight),
                                    (e._isRegisterEvent = !0),
                                    c.ttConstant.isAddToTable ||
                                        ((c.ttConstant.isAddToTable = !0),
                                        window.tt.onTouchEnd(function (t) {
                                            if (c.ttConstant.ttZhuo) {
                                                var a = t.changedTouches[0].clientX,
                                                    d = t.changedTouches[0].clientY,
                                                    p = a / u,
                                                    h = d / f,
                                                    _ = cc.winSize.width * p,
                                                    g = cc.winSize.height * h,
                                                    m = cc.winSize.height - g,
                                                    A = cc.v3(_, m);
                                                A.x >= o &&
                                                    A.x <= n &&
                                                    A.y >= i &&
                                                    A.y <= r &&
                                                    window.tt.addShortcut({
                                                        success: function success() {
                                                            (e.node.active = !1),
                                                                (c.ttConstant.ttZhuo = !1),
                                                                (c.ttConstant.ifZhuo = !0),
                                                                console.log("添加桌面成功"),
                                                                l.ttUtils.ordinaryObjectEvent("user_desktop", {
                                                                    ret: "success"
                                                                });
                                                        },
                                                        fail: function fail(e) {
                                                            console.log("添加桌面失败", e.errMsg),
                                                                s.Core.LyUtils.showToast("添加桌面失败"),
                                                                l.ttUtils.ordinaryObjectEvent("user_desktop", {
                                                                    ret: "fail"
                                                                });
                                                        }
                                                    });
                                            }
                                        }));
                            },
                            fail: function fail() {
                                console.log("getSystemInfo 调用失败");
                            }
                        });
                    } else this.node.active = !1;
                }),
                r([f], t)
            );
        })(cc.Component));
o.default = d;
