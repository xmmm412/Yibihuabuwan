var e = require;
var t = module;
var o = exports;
var _i6,
    a =
        (this && this.__extends) ||
        ((_i6 = function i(e, t) {
            return (_i6 =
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
            _i6(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    n =
        (this && this.__decorate) ||
        function (e, t, o, i) {
            var a,
                n = arguments.length,
                c = n < 3 ? t : null === i ? (i = Object.getOwnPropertyDescriptor(t, o)) : i;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, i);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (a = e[r]) && (c = (n < 3 ? a(c) : n > 3 ? a(t, o, c) : a(t, o)) || c);
                }
            return n > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("LyConcealAdConfig"),
    r = e("Core"),
    s = e("gameSaveHCRGameConfig"),
    l = e("gameSaveHCRGameData"),
    d = e("gameSaveHCRGameUtils"),
    p = e("gameSaveHCRSelectLvItem"),
    m = cc._decorator,
    f = m.ccclass,
    u = m.property,
    v = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.nodeScrollView = null), (t.contentNode = null), (t.selectLvItem = null), (t.adNativeNode = null), t
            );
        }
        return (
            a(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                r.Core.PlatformCtrl.openConcealAd(c.LyConcealAdConfig.enter_selLv_yjhcr);
            }),
            (t.prototype.initUI = function () {
                for (
                    var e = this, t = l.default.getNowLv(), o = 0;
                    o < s.gameSaveHCRGameConfig.txtConfigs.length;
                    o++
                ) {
                    var i = cc.instantiate(this.selectLvItem);
                    (i.opacity = 0), this.contentNode.addChild(i), i.getComponent(p.default).init(o + 1);
                    var a = 0.05 * (o + 8 - t);
                    (a = a < 0 ? 0 : a), i.runAction(cc.sequence(cc.delayTime(a), cc.fadeIn(0.2)));
                }
                setTimeout(function () {
                    e.moveToNowPos();
                }, 50);
            }),
            (t.prototype.updateUI = function () {
                for (var e = this, t = l.default.getNowLv(), o = 0; o < this.contentNode.childrenCount; o++) {
                    var i = this.contentNode.children[o];
                    (i.opacity = 0), i.getComponent(p.default).updateUI();
                    var a = 0.05 * (o + 8 - t);
                    (a = a < 0 ? 0 : a), i.runAction(cc.sequence(cc.delayTime(a), cc.fadeIn(0.2)));
                }
                setTimeout(function () {
                    e.moveToNowPos();
                }, 50);
            }),
            (t.prototype.moveToNowPos = function () {
                var e = this.nodeScrollView.getContentPosition(),
                    t = this.nodeScrollView.getMaxScrollOffset().y + e.y,
                    o = l.default.getNowLv(),
                    i = this.contentNode.children[o - 1],
                    a = Math.abs(i.y),
                    n = e.y + a - i.height / 2 - i.height - this.contentNode.getComponent(cc.Layout).spacingY;
                (n = (n = n <= e.y ? e.y : n) > t ? t : n), this.nodeScrollView.setContentPosition(cc.v2(e.x, n));
            }),
            (t.prototype.onClickExit = function () {
                d.default.openEffect("click"), (this.node.active = !1);
            }),
            n([u(cc.ScrollView)], t.prototype, "nodeScrollView", void 0),
            n([u(cc.Node)], t.prototype, "contentNode", void 0),
            n([u(cc.Prefab)], t.prototype, "selectLvItem", void 0),
            n([u(cc.Node)], t.prototype, "adNativeNode", void 0),
            n([f], t)
        );
    })(cc.Component);
o.default = v;
