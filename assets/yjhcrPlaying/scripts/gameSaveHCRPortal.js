var e = require;
var t = module;
var o = exports;
var _r66,
    n =
        (this && this.__extends) ||
        ((_r66 = function r(e, t) {
            return (_r66 =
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
            _r66(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    i = cc._decorator,
    p = i.ccclass,
    u = i.property,
    l = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.otherPortal = null),
                (t.transferPosNode = null),
                (t.checkConcatNode = null),
                (t._nowCheckNodeRect = null),
                (t._beginCheck = !1),
                (t._time = 0),
                t
            );
        }
        var o;
        return (
            n(t, e),
            (o = t),
            (t.prototype.start = function () {
                var e = this;
                setTimeout(function () {
                    e.setBeginCheck(!0);
                }, 300);
            }),
            (t.prototype.setBeginCheck = function (e) {
                if (((this._beginCheck = e), e)) {
                    var t = this.node.convertToWorldSpaceAR(cc.v2(0, 0));
                    if (this.checkConcatNode) {
                        var o = this.checkConcatNode.convertToNodeSpaceAR(t);
                        this._nowCheckNodeRect = new cc.Rect(o.x, o.y, this.node.width, this.node.height);
                    }
                }
            }),
            (t.prototype.doConcatLogic = function (e) {
                if (this.otherPortal) {
                    var t = e.getComponent(cc.RigidBody),
                        o = this.otherPortal.transferPosNode.convertToWorldSpaceAR(cc.v2(0, 0)),
                        r = e.parent.convertToNodeSpaceAR(o);
                    (e.x = r.x),
                        (e.y = r.y),
                        (t.linearVelocity = cc.v2(0, -Math.floor(t.linearVelocity.y))),
                        c.default.emit("update_chuanyue");
                }
            }),
            (t.prototype.update = function () {
                if (this._beginCheck && this.checkConcatNode) {
                    var e = this.node.convertToWorldSpaceAR(cc.v2(0, 0)),
                        t = this.checkConcatNode.convertToNodeSpaceAR(e),
                        o = new cc.Rect(t.x, t.y, this.node.width / 2, this.node.height / 2),
                        r = this.checkConcatNode.getComponent(cc.PhysicsPolygonCollider).points;
                    cc.Intersection.rectPolygon(o, r) && this.doConcatLogic(this.checkConcatNode);
                }
            }),
            a([u(o)], t.prototype, "otherPortal", void 0),
            a([u(cc.Node)], t.prototype, "transferPosNode", void 0),
            a([u(cc.Node)], t.prototype, "checkConcatNode", void 0),
            a([p], t)
        );
    })(cc.Component);
o.default = l;
