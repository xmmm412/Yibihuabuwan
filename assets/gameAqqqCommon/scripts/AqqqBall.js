var e = require;
var t = module;
var o = exports;
var _n,
    i =
        (this && this.__extends) ||
        ((_n = function n(e, t) {
            return (_n =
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
            _n(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = cc._decorator,
    r = a.ccclass,
    s = (a.property, e("AqqqCommon")),
    l = e("AqqqGameGoods"),
    d = new Array(
        1,
        1,
        1,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        1,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        1,
        1,
        1,
        3,
        2,
        1,
        1,
        1,
        2,
        1,
        2,
        5,
        5,
        1,
        1,
        1,
        1,
        2,
        4,
        1,
        3,
        2,
        1,
        1,
        2,
        3,
        2,
        4,
        2,
        2,
        1,
        1,
        2,
        2,
        2,
        1,
        1,
        2,
        1,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        3,
        2,
        2,
        1,
        2,
        2,
        2,
        1,
        2,
        1,
        1,
        1,
        3,
        1,
        2,
        1,
        4,
        2,
        2,
        2,
        2,
        1,
        1,
        1,
        2,
        2,
        2,
        1,
        2,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        3,
        3,
        3,
        3,
        1,
        5,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        1,
        0,
        0,
        0,
        0,
        0,
        0
    ),
    u = (function (e) {
        function t() {
            return (null !== e && e.apply(this, arguments)) || this;
        }
        return (
            i(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.onBeginContact = function (e, t, o) {
                if ("ball2" == o.node.name) {
                    cc.log("WIN!!!"), (s.default.deathOnARoll = 0);
                    var n = l.AqqqGameGoods.getGoodsNum(
                            l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)]
                        ),
                        i = l.AqqqGameGoods.getGoodsNum(l.AqqqGameGoods.GoodsId_Gold),
                        c = i,
                        a = 0;
                    if (s.default.drawTaken <= d[parseInt(s.default.currentLvlNum)])
                        switch (((a = 3), n.toString())) {
                            case s.default.CURRENTLEVEL.toString():
                                (i += 50),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        3
                                    );
                                break;
                            case "1":
                                (i += 40),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        3
                                    );
                                break;
                            case "2":
                                (i += 20),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        3
                                    );
                                break;
                            case "3":
                                i += 3;
                        }
                    else if (s.default.drawTaken <= d[parseInt(s.default.currentLvlNum)] + 5)
                        switch (((a = 2), n.toString())) {
                            case s.default.CURRENTLEVEL.toString():
                                (i += 30),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        2
                                    );
                                break;
                            case "1":
                                (i += 20),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        2
                                    );
                                break;
                            case "2":
                            case "3":
                                i += 2;
                        }
                    else
                        switch (((a = 1), n.toString())) {
                            case s.default.CURRENTLEVEL.toString():
                                (i += 10),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        1
                                    );
                                break;
                            case "1":
                            case "2":
                            case "3":
                                i += 1;
                        }
                    parseInt(s.default.currentLvlNum) < s.default.MAXChapter &&
                        l.AqqqGameGoods.getGoodsNum(
                            l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum) + 1]
                        ) == s.default.LOCKED &&
                        l.AqqqGameGoods.setGoodsNum(
                            l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum) + 1],
                            s.default.CURRENTLEVEL
                        ),
                        l.AqqqGameGoods.setGoodsNum(l.AqqqGameGoods.GoodsId_Gold, i),
                        (cc.director.getPhysicsManager().enabled = !1);
                    var r = new cc.Event.EventCustom("win", !0);
                    (r.detail = {
                        star: a,
                        gold: i - c,
                        pos: this.node.parent.convertToWorldSpaceAR(
                            cc.v2((this.node.x + o.node.x) / 2, (this.node.y + o.node.y) / 2)
                        )
                    }),
                        this.node.dispatchEvent(r);
                }
                ("dieBlock" != o.node.name && "laser" != o.node.name) ||
                    ("laser" == o.node.name && (this.node.active = !1),
                    "ball1" == this.node.name || this.node.name,
                    this.node.dispatchEvent(new cc.Event.EventCustom("fail", !0)),
                    (cc.director.getPhysicsManager().enabled = !1));
            }),
            c([r], t)
        );
    })(cc.Component);
o.default = u;
