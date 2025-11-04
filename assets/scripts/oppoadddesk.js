var e = require;
var t = module;
var o = exports;
var _n16,
    i =
        (this && this.__extends) ||
        ((_n16 = function n(e, t) {
            return (_n16 =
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
            _n16(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    c = e("OppoModule"),
    l = cc._decorator,
    u = l.ccclass,
    f = l.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.fingersp = null), (t._is_move = !1), (t.movepos = 0), (t._scale_num = 0), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.OppoQuickGame
                    ? ((this.node.active = !0),
                      (this._scale_num = this.node.scale),
                      cc
                          .tween(this.fingersp)
                          .by(0.4, {position: cc.v3(0, 75, 0)})
                          .by(0.4, {position: cc.v3(0, -75, 0)})
                          .union()
                          .repeatForever()
                          .start(),
                      this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
                      this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMoved, this),
                      this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
                      this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this))
                    : (this.node.active = !1);
            }),
            (t.prototype.onTouchStart = function () {
                cc
                    .tween(this.node)
                    .to(0.1, {scale: this._scale_num + 0.1})
                    .start(),
                    (this._is_move = !1),
                    (this.movepos = 0);
            }),
            (t.prototype.onTouchMoved = function (e) {
                var t = e.getDelta();
                (this.movepos += Math.abs(t.x) + Math.abs(t.y)),
                    this.movepos >= 10 && (this._is_move = !0),
                    (this.node.x = Math.max(
                        -cc.winSize.width / 2 + this.node.width / 2,
                        Math.min(cc.winSize.width / 2 - this.node.width / 2, this.node.x + t.x)
                    )),
                    (this.node.y = Math.max(
                        -cc.winSize.height / 2 + this.node.height / 2,
                        Math.min(cc.winSize.height / 2 - this.node.height / 2, this.node.y + t.y)
                    ));
            }),
            (t.prototype.onTouchEnd = function () {
                var e = this;
                cc.tween(this.node)
                    .to(0.1, {scale: this._scale_num})
                    .call(function () {
                        e._is_move || (e.CreateDeskTag(), (e.movepos = 0), (e._is_move = !1));
                    })
                    .start();
            }),
            (t.prototype.onTouchCancel = function () {
                this._is_move = !1;
            }),
            (t.prototype.onClickDesk = function () {
                c.OppoModule.DESK_NODE
                    ? ((c.OppoModule.DESK_NODE.active = !0), (c.OppoModule.DESK_NODE.parent = cc.find("Canvas")))
                    : cc.loader.loadRes("commonannel/oppo/Desk_node", cc.Prefab, function (e, t) {
                          if (e) console.error("loadResMsg err:", e.message || e);
                          else {
                              var o = cc.instantiate(t);
                              (o.active = !0),
                                  cc.find("Canvas").addChild(o),
                                  (o.zIndex = 9999),
                                  (c.OppoModule.DESK_NODE = o);
                          }
                      });
            }),
            (t.prototype.CreateDeskTag = function () {
                qg.hasShortcutInstalled({
                    success: function success(e) {
                        0 == e
                            ? (console.log("falsefalsefalsefalsefalse"),
                              qg.installShortcut({
                                  success: function success() {},
                                  fail: function fail() {
                                      s.Core.LyUtils.showToast("授权失败,请稍后再试");
                                  },
                                  complete: function complete() {}
                              }))
                            : s.Core.LyUtils.showToast("图标已存在");
                    },
                    fail: function fail() {},
                    complete: function complete() {}
                });
            }),
            (t.prototype.setGamePosition = function () {
                (this.node.x = -400), (this.node.y = -475);
            }),
            r([f(cc.Node)], t.prototype, "fingersp", void 0),
            r([u], t)
        );
    })(cc.Component);
o.default = d;
