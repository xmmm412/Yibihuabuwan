var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var i = e("AllGameConfigs"),
    a = e("Core"),
    n = (function () {
        function e() {}
        return (
            (e.openEffect = function (e) {
                a.Core.AudioManager.playLocalEffect(i.YJHCR_BUNDLE_NAMES.COMMON, "audio/" + e, !1);
            }),
            (e.getElemIsAlreadyLoad = function (e, t) {
                for (var o = 0; o < t.length; o++) {
                    var i = t[o];
                    if (i.name == e) return i.elem;
                }
                return !1;
            }),
            (e.orderLoadMsg = function (e, t, o) {
                this._loadingArray.push({name: e, type: t, callFunc: o}),
                    this._isLoading || ((this._isLoading = !0), this.loadResMsg2(e, t, o, 0));
            }),
            (e.loadResMsg2 = function (e, t, o, i) {
                var a = this;
                void 0 === i && (i = 0),
                    cc.loader.loadRes(e, t, function (n, c) {
                        if (n) {
                            if ((console.error("loadResMsg err:", n.message || n), (i += 1) < 3))
                                a.loadResMsg2(e, t, o, i);
                            else if ((a._loadingArray.shift(), a._loadingArray.length > 0)) {
                                var r = a._loadingArray[0];
                                a.loadResMsg2(r.name, r.type, r.callfunc, 0);
                            } else a._isLoading = !1;
                        } else a._alreadyLoadMsg.push({name: e, elem: c}), "function" == typeof o && o(c), a._loadingArray.shift(), a._loadingArray.length > 0 ? ((r = a._loadingArray[0]), a.loadResMsg2(r.name, r.type, r.callFunc, 0)) : (a._isLoading = !1);
                    });
            }),
            (e.loadResMsg = function (e, t, o, i) {
                var a = this;
                void 0 === i && (i = 0);
                var n = this.getElemIsAlreadyLoad(e, this._alreadyLoadMsg);
                n
                    ? "function" == typeof o && o(n)
                    : cc.loader.loadRes(e, t, function (n, c) {
                          if (n)
                              return (
                                  console.error("loadResMsg err:", n.message || n),
                                  void (
                                      (i += 1) < 3 &&
                                      setTimeout(function () {
                                          a.loadResMsg(e, t, o, i);
                                      }, 50)
                                  )
                              );
                          a._alreadyLoadMsg.push({name: e, elem: c}), "function" == typeof o && o(c);
                      });
            }),
            (e.setBtnEnabled = function (e) {
                var t = e.getComponent(cc.Button);
                (t.interactable = !1),
                    setTimeout(function () {
                        t.interactable = !0;
                    }, 500);
            }),
            (e._jellyPopLayer = function (e, t) {
                (e.scale = 0.1),
                    (e.opacity = 0),
                    e.runAction(
                        cc.sequence(
                            cc.spawn(cc.fadeIn(0.2), cc.scaleTo(0.2, 1.1)),
                            cc.scaleTo(0.06, 1),
                            cc.callFunc(function () {
                                "function" == typeof t && t();
                            })
                        )
                    );
            }),
            (e._jellyPushLayer = function (e, t) {
                e.runAction(
                    cc.sequence(
                        cc.scaleTo(0.06, 1.1),
                        cc.spawn(cc.scaleTo(0.2, 0), cc.fadeOut(0.2)),
                        cc.callFunc(function () {
                            "function" == typeof t && t();
                        })
                    )
                );
            }),
            (e.getTwoPointDis = function (e, t) {
                var o = (t.x - e.x) * (t.x - e.x),
                    i = (t.y - e.y) * (t.y - e.y);
                return Math.sqrt(o + i);
            }),
            (e.checkPointInRect = function (e, t) {
                var o = t.width,
                    i = t.height,
                    a = t.x,
                    n = t.y,
                    c = e.x,
                    r = e.y;
                return c >= a - o / 2 && c <= a + o / 2 && r <= n + i / 2 && r >= n - i / 2;
            }),
            (e._alreadyLoadMsg = []),
            (e._isLoading = !1),
            (e._loadingArray = []),
            e
        );
    })();
o.default = n;
