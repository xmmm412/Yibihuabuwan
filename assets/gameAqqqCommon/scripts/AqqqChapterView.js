var e = require;
var t = module;
var o = exports;
var _n2,
    i =
        (this && this.__extends) ||
        ((_n2 = function n(e, t) {
            return (_n2 =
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
            _n2(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                c = arguments.length,
                a = c < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (i = e[r]) && (a = (c < 3 ? i(a) : c > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return c > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("AqqqCommon"),
    r = e("AqqqGameGoods"),
    s = e("AqqqGameSound"),
    l = cc._decorator,
    d = l.ccclass,
    u = l.property,
    p = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.pageView = null),
                (t.page = null),
                (t.element = null),
                (t.bg = null),
                (t.grayStar = null),
                (t.nodeArr = []),
                (t.seleted = !1),
                (t.currLv = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                for (var e = 0; e < a.default.MAXChapter; e++) {
                    this.nodeArr.push(cc.instantiate(this.element));
                }
            }),
            (t.prototype.start = function () {
                for (
                    var e = this, t = Math.floor((a.default.MAXChapter + 14) / 15), o = 0, n = null, i = null, c = 0;
                    c < t;
                    c++
                ) {
                    (n = cc.instantiate(this.page)),
                        this.pageView.addPage(n),
                        (o = 15 * (c + 1) <= a.default.MAXChapter ? 15 * (c + 1) : a.default.MAXChapter);
                    for (var s = 15 * c; s < o; s++) {
                        ((i = this.nodeArr.pop()).name = (
                            s +
                            1 +
                            1e3 * r.AqqqGameGoods.getGoodsNum(r.AqqqGameGoods.GoodsId_Chapter[s + 1])
                        ).toString()),
                            n.children[0].addChild(i),
                            this.handle(i, r.AqqqGameGoods.getGoodsNum(r.AqqqGameGoods.GoodsId_Chapter[s + 1]), s + 1);
                    }
                }
                this.scheduleOnce(function () {
                    e.pageView.scrollToPage(Math.floor(e.currLv / 15), 0.01);
                }, 0);
            }),
            (t.prototype.onEnable = function () {
                this.node.on("elementClick", this.click, this);
            }),
            (t.prototype.onDisable = function () {
                this.node.off("elementClick");
            }),
            (t.prototype.handle = function (e, t, o) {
                switch (t) {
                    case a.default.CURRENTLEVEL:
                        this.currentHandle(e, o), (this.currLv = o);
                        break;
                    case a.default.ONESTAR:
                    case a.default.TWOSTARS:
                    case a.default.THREESTARS:
                        this.passedHandle(e, o, t);
                        break;
                    case a.default.LOCKED:
                        this.lockHandle(e);
                }
            }),
            (t.prototype.lockHandle = function (e) {
                e.getChildByName("choose_suo").active = !0;
            }),
            (t.prototype.passedHandle = function (e, t, o) {
                var n = e.getChildByName("lv"),
                    i = e.getChildByName("stars");
                (n.getComponent(cc.Label).string = t.toString()), (n.color = cc.color(0, 0, 0).fromHEX("#3AA1D9"));
                for (var c = 3; c > o; c--) {
                    i.children[c - 1].getComponent(cc.Sprite).spriteFrame = this.grayStar;
                }
                (e.getChildByName("choose_guanqia_bg1-1").active = !0), (n.active = !0), (i.active = !0);
            }),
            (t.prototype.currentHandle = function (e, t) {
                e.getComponent(cc.Sprite).spriteFrame = this.bg;
                var o = e.getChildByName("lv");
                (o.getComponent(cc.Label).string = t.toString()), (o.color = cc.color(255, 255, 255)), (o.active = !0);
            }),
            (t.prototype.click = function (e) {
                if (!this.seleted) {
                    this.seleted = !0;
                    var t = new cc.Event.EventCustom("gameStart", !0);
                    (t.detail = e.detail), this.node.dispatchEvent(t);
                }
            }),
            (t.prototype.homeBtnClick = function () {
                s.AqqqGameSound.playButtonEffect(), this.node.removeFromParent();
            }),
            c([u(cc.PageView)], t.prototype, "pageView", void 0),
            c([u(cc.Prefab)], t.prototype, "page", void 0),
            c([u(cc.Prefab)], t.prototype, "element", void 0),
            c([u(cc.SpriteFrame)], t.prototype, "bg", void 0),
            c([u(cc.SpriteFrame)], t.prototype, "grayStar", void 0),
            c([d], t)
        );
    })(cc.Component);
o.default = p;
