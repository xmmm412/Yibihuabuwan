var e = require;
var t = module;
var o = exports;
var _r64,
    n =
        (this && this.__extends) ||
        ((_r64 = function r(e, t) {
            return (_r64 =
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
            _r64(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    a =
        (this && this.__decorate) ||
        function (e, t, o, r) {
            var n,
                a = arguments.length,
                c = a < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, r);
            else
                for (var i = e.length - 1; i >= 0; i--) {
                    (n = e[i]) && (c = (a < 3 ? n(c) : a > 3 ? n(t, o, c) : n(t, o)) || c);
                }
            return a > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("gameSaveHCREventManager"),
    i = e("gameSaveHCRGameConfig"),
    p = e("gameSaveHCRGameData"),
    u = e("gameSaveHCRGameUtils"),
    l = e("gameSaveHCRViewControl"),
    s = cc._decorator,
    f = s.ccclass,
    v = s.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.canTouchDrawLine = !0),
                (t._isAlive = !0),
                (t._isLine = 0),
                (t.otherGroup = null),
                (t.otherCollider = null),
                t
            );
        }
        return (
            n(t, e),
            (t.prototype.onLoad = function () {
                this._isAlive = !0;
            }),
            (t.prototype.start = function () {
                c.default.on("update_chuanyue", this.chuanyue, this);
            }),
            (t.prototype.onDestroy = function () {
                c.default.off("update_chuanyue", this.chuanyue, this);
            }),
            (t.prototype.chuanyue = function () {
                this._isLine = 0;
            }),
            (t.prototype.doManDie = function () {
                (this._isAlive = !1), (this.node.active = !1);
            }),
            (t.prototype.onBeginContact = function (e, t, o) {
                if (!p.default.IS_GAME_OVER) {
                    var r = t.node,
                        n = o.node,
                        a = r.group,
                        c = n.group;
                    a == i.ELEM_GROUNP.MAN &&
                        ((this.otherCollider = n),
                        (this.otherGroup = c),
                        c == i.ELEM_GROUNP.LINE
                            ? this.canTouchDrawLine
                                ? (this.unschedule(this.lineTimeAdd), this.schedule(this.lineTimeAdd, 1))
                                : (this.doManDie(), l.default.getManager(l.GAME_STATU.GAME).checkGameOver())
                            : c == i.ELEM_GROUNP.DIE || c == i.ELEM_GROUNP.STON
                            ? ((this._isLine = 0),
                              this.doManDie(),
                              l.default.getManager(l.GAME_STATU.GAME).checkGameOver())
                            : c == i.ELEM_GROUNP.BOMB
                            ? (u.default.openEffect("bomb"),
                              (n.active = !1),
                              (this._isLine = 0),
                              this.doManDie(),
                              l.default.getManager(l.GAME_STATU.GAME).checkGameOver())
                            : c == i.ELEM_GROUNP.THORN
                            ? (u.default.openEffect("thorn"),
                              (this._isLine = 0),
                              this.doManDie(),
                              l.default.getManager(l.GAME_STATU.GAME).checkGameOver())
                            : c == i.ELEM_GROUNP.FOOD
                            ? ((n.active = !1),
                              (this.node.active = !0),
                              l.default.getManager(l.GAME_STATU.GAME).checkGameOver())
                            : c == i.ELEM_GROUNP.FOOD1 &&
                              ((this.node.active = !0), l.default.getManager(l.GAME_STATU.GAME).checkGameOver()));
                }
            }),
            (t.prototype.lineTimeAdd = function () {
                this._isLine++, this._isLine >= 3 && this.unschedule(this.lineTimeAdd);
            }),
            a([v(cc.Boolean)], t.prototype, "canTouchDrawLine", void 0),
            a([f], t)
        );
    })(cc.Component);
o.default = d;
