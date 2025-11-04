var c = require;
var v = module;
var a = exports;
Object.defineProperty(a, "__esModule", {value: !0});
var e = c("Core"),
    P = c("AllGameConfigs"),
    t = (function () {
        function c() {}
        return (
            (c.openEffect = function (c) {
                e.Core.AudioManager.playLocalEffect(P.FKDXT_BUNDLE_NAMES.COMMON, "audio/" + c, !1);
            }),
            (c.getElemIsAlreadyLoad = function (c, v) {
                for (var a = 0; a < v.length; a++) {
                    var e = v[a];
                    if (e.name == c) return e.elem;
                }
                return !1;
            }),
            (c.orderLoadMsg = function (c, v, a) {
                this._loadingArray.push({name: c, type: v, callFunc: a}),
                    this._isLoading || ((this._isLoading = !0), this.loadResMsg2(c, v, a, 0));
            }),
            (c.loadResMsg2 = function (c, v, a, e) {
                var P = this;
                void 0 === e && (e = 0),
                    cc.loader.loadRes(c, v, function (t, w) {
                        if (t) {
                            if ((console.error("loadResMsg err:", t.message || t), (e += 1) < 3))
                                P.loadResMsg2(c, v, a, e);
                            else if ((P._loadingArray.shift(), P._loadingArray.length > 0)) {
                                var r = P._loadingArray[0];
                                P.loadResMsg2(r.name, r.type, r.callfunc, 0);
                            } else P._isLoading = !1;
                        } else P._alreadyLoadMsg.push({name: c, elem: w}), "function" == typeof a && a(w), P._loadingArray.shift(), P._loadingArray.length > 0 ? ((r = P._loadingArray[0]), P.loadResMsg2(r.name, r.type, r.callFunc, 0)) : (P._isLoading = !1);
                    });
            }),
            (c.loadResMsg = function (c, v, a, e) {
                var P = this;
                void 0 === e && (e = 0);
                var t = this.getElemIsAlreadyLoad(c, this._alreadyLoadMsg);
                t
                    ? "function" == typeof a && a(t)
                    : cc.loader.loadRes(c, v, function (t, w) {
                          if (t)
                              return (
                                  console.error("loadResMsg err:", t.message || t),
                                  void (
                                      (e += 1) < 3 &&
                                      setTimeout(function () {
                                          P.loadResMsg(c, v, a, e);
                                      }, 50)
                                  )
                              );
                          P._alreadyLoadMsg.push({name: c, elem: w}), "function" == typeof a && a(w);
                      });
            }),
            (c.setBtnEnabled = function (c) {
                var v = c.getComponent(cc.Button);
                (v.interactable = !1),
                    setTimeout(function () {
                        v.interactable = !0;
                    }, 500);
            }),
            (c._jellyPopLayer = function (c, v) {
                (c.scale = 0.1),
                    (c.opacity = 0),
                    c.runAction(
                        cc.sequence(
                            cc.spawn(cc.fadeIn(0.2), cc.scaleTo(0.2, 1.1)),
                            cc.scaleTo(0.06, 1),
                            cc.callFunc(function () {
                                "function" == typeof v && v();
                            })
                        )
                    );
            }),
            (c._jellyPushLayer = function (c, v) {
                c.runAction(
                    cc.sequence(
                        cc.scaleTo(0.06, 1.1),
                        cc.spawn(cc.scaleTo(0.2, 0), cc.fadeOut(0.2)),
                        cc.callFunc(function () {
                            "function" == typeof v && v();
                        })
                    )
                );
            }),
            (c.getTwoPointDis = function (c, v) {
                var a = (v.x - c.x) * (v.x - c.x),
                    e = (v.y - c.y) * (v.y - c.y);
                return Math.sqrt(a + e);
            }),
            (c.checkPointInRect = function (c, v) {
                var a = v.width,
                    e = v.height,
                    P = v.x,
                    t = v.y,
                    w = c.x,
                    r = c.y;
                return w >= P - a / 2 && w <= P + a / 2 && r <= t + e / 2 && r >= t - e / 2;
            }),
            (c.getTwoPointAngle = function (c, v) {
                return Math.atan2(v.y - c.y, v.x - c.x);
            }),
            (c.radOnePointOnCircle = function (c, v) {
                var a = c.sub(v);
                return new cc.Vec2(1, 0).signAngle(a);
            }),
            (c.radTwoPOnR = function (c, v, a) {
                var e = c.sub(a),
                    P = v.sub(a);
                return e.signAngle(P);
            }),
            (c.CalcQieDian = function (v, a, e, P) {
                void 0 === P && (P = new cc.Vec2(0, 0));
                var t = new cc.Vec2(0, 0),
                    w = new cc.Vec2(0, 0),
                    r = (new cc.Vec2(0, 0), new cc.Vec2(0, 0), e / (t = a.sub(v)).mag());
                if (((w = t.mul(r)), c.radTwoPOnR(a, P, v) < 0)) var n = -Math.acos(r);
                else n = Math.acos(r);
                return w.rotate(n).add(v);
            }),
            (c.getLineOutSidePonit = function (c, v, a, e, P) {
                var t = c / 2 + 4,
                    w = Math.sqrt(Math.pow(e - v, 2) + Math.pow(P - a, 2)),
                    r = (t * -(P - a)) / w,
                    n = (t * (e - v)) / w;
                return {left: cc.v2(v - r, a - n), right: cc.v2(v + r, a + n)};
            }),
            (c._alreadyLoadMsg = []),
            (c._isLoading = !1),
            (c._loadingArray = []),
            c
        );
    })();
a.default = t;
