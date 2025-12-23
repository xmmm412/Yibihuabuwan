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
                for (var c = e.length - 1; c >= 0; c--) {
                    (i = e[c]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("LyConcealAdConfig"),
    c = e("PlaformConfig"),
    s = e("Core"),
    l = e("AllGameConfigs"),
    d = e("AqqqCommon"),
    p = e("AqqqGameGoods"),
    m = e("AqqqGameSound"),
    u = e("AqqqMain"),
    q = cc._decorator,
    f = q.ccclass,
    h = q.property,
    g = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.gold = null),
                (t.page = null),
                (t.skinItem = null),
                (t.pageView = null),
                (t.unlockSkin = null),
                (t.unlockSkinName = null),
                (t.unlockSkinDes = null),
                (t.skinAtlas = null),
                (t.skinBig = null),
                (t.nodeArr = []),
                (t.labelBg = []),
                (t.currSkin = null),
                (t.boughtSkin = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                var e = d.default.SKINNum;
                // s.Core.PlatformCtrl.getPlatformType() == c.PLATFORM.TouTiaoGame && (e = d.default.SKINNum - 2);
                for (var t = 0; t < e; t++) {
                    this.nodeArr.push(cc.instantiate(this.skinItem));
                }
                (this.gold.string = p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Gold).toString()),
                    this.node.on("currChange", this.change, this),
                    this.node.on("unlock", this.unlock, this);
            }),
            (t.prototype.start = function () {
                var e = d.default.SKINNum;
                // s.Core.PlatformCtrl.getPlatformType() == c.PLATFORM.TouTiaoGame && (e = d.default.SKINNum - 2);
                for (var t = Math.floor((e + 7) / 8), o = 0, n = null, i = null, r = 0; r < t; r++) {
                    (n = cc.instantiate(this.page)), this.pageView.addPage(n), (o = 8 * (r + 1) <= e ? 8 * (r + 1) : e);
                    for (var a = 8 * r; a < o; a++) {
                        ((i = this.nodeArr.pop()).name = (a + 1).toString()),
                            n.addChild(i),
                            this.handle(i),
                            1 == a && (i.active = !1);
                    }
                }
            }),
            (t.prototype.onEnable = function () {
                s.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.enter_skin_aqqq);
            }),
            (t.prototype.handle = function (e) {
                (e.getChildByName("pf_pf1").getComponent(cc.Sprite).spriteFrame = this.skinAtlas.getSpriteFrame(
                    "skin" + e.name + "_1"
                )),
                    (e.getChildByName("pf_pf2").getComponent(cc.Sprite).spriteFrame = this.skinAtlas.getSpriteFrame(
                        "skin" + e.name + "_2"
                    ));
                var t = p.AqqqGameGoods.GoodsId_Skin_0 + parseInt(e.name);
                p.AqqqGameGoods.getGoodsNum(t) > 0
                    ? p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Skin_0) == t && this.usingHandle(e)
                    : this.lockedHandle(e);
            }),
            (t.prototype.usingHandle = function (e) {
                (e.getChildByName("pf_shiyongzhong_bg").active = !0),
                    (e.getChildByName("pf_gou").active = !0),
                    (this.currSkin = e);
            }),
            (t.prototype.lockedHandle = function (e) {
                (e.getChildByName("pf_sidai").active = !0),
                    (e.getChildByName("pf_sidai").getChildByName("moneyNum").getComponent(cc.Label).string =
                        "x" + d.default.skinPrice[parseInt(e.name)]);
            }),
            (t.prototype.unlockedHandle = function () {}),
            (t.prototype.hideSkinView = function () {
                m.AqqqGameSound.playButtonEffect(), this.node.removeFromParent();
            }),
            (t.prototype.change = function (e) {
                this.currSkin &&
                    ((this.currSkin.getChildByName("pf_shiyongzhong_bg").active = !1),
                    (this.currSkin.getChildByName("pf_gou").active = !1)),
                    (this.currSkin = e.detail),
                    (this.currSkin.getChildByName("pf_shiyongzhong_bg").active = !0),
                    (this.currSkin.getChildByName("pf_gou").active = !0),
                    p.AqqqGameGoods.setGoodsNum(
                        p.AqqqGameGoods.GoodsId_Skin_0,
                        p.AqqqGameGoods.GoodsId_Skin_0 + parseInt(e.detail.name)
                    );
            }),
            (t.prototype.unlock = function (e) {
                s.Core.AudioManager.playLocalEffect(l.AQQQ_BUNDLE_NAMES.COMMON, "audio/unlock", !1),
                    (this.boughtSkin = e.detail),
                    (this.unlockSkin.children[0].getComponent(cc.Sprite).spriteFrame = this.skinBig.getSpriteFrame(
                        "skin" + e.detail.name + "_1"
                    )),
                    (this.unlockSkin.children[1].getComponent(cc.Sprite).spriteFrame = this.skinBig.getSpriteFrame(
                        "skin" + e.detail.name + "_2"
                    )),
                    (this.unlockSkinName.children[0].getChildByName("New Label").getComponent(cc.Label).string =
                        d.default.skinName[parseInt(e.detail.name)][0]),
                    (this.unlockSkinName.children[1].getChildByName("New Label").getComponent(cc.Label).string =
                        d.default.skinName[parseInt(e.detail.name)][1]);
                for (
                    var t = this.unlockSkinDes.children[0].getChildByName("js_wenzi_bg"),
                        o = this.unlockSkinDes.children[1].getComponent(cc.Label).fontSize,
                        n = d.default.skinDescript[parseInt(e.detail.name)].length * o,
                        i = Math.ceil(
                            (n - t.width + 15) /
                                (t.width + this.unlockSkinDes.children[0].getComponent(cc.Layout).spacingX)
                        ),
                        r = 0;
                    r < i;
                    r++
                ) {
                    this.labelBg.push(cc.instantiate(t)), this.unlockSkinDes.children[0].addChild(this.labelBg[r]);
                }
                (this.unlockSkinDes.children[1].getComponent(cc.Label).string =
                    d.default.skinDescript[parseInt(e.detail.name)]),
                    (this.node.getChildByName("unlockLayer").active = !0),
                    cc.find("unlockLayer/z", this.node).getComponent(cc.Animation).play();
            }),
            (t.prototype.buy = function () {
                m.AqqqGameSound.playButtonEffect(),
                    p.AqqqGameGoods.useGoodsNum(
                        p.AqqqGameGoods.GoodsId_Gold,
                        d.default.skinPrice[parseInt(this.boughtSkin.name)]
                    ),
                    p.AqqqGameGoods.setGoodsNum(p.AqqqGameGoods.GoodsId_Skin_0 + parseInt(this.boughtSkin.name), 1),
                    this.labelBg.forEach(function (e) {
                        e.destroy();
                    }),
                    this.labelBg.splice(0, this.labelBg.length),
                    (this.node.getChildByName("unlockLayer").active = !1),
                    (this.boughtSkin.getChildByName("pf_sidai").active = !1),
                    (this.gold.string = p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Gold).toString()),
                    cc.find("main").getComponent(u.default).processData(),
                    (cc.find("unlockLayer/z", this.node).opacity = 0);
            }),
            r([h(cc.Label)], t.prototype, "gold", void 0),
            r([h(cc.Prefab)], t.prototype, "page", void 0),
            r([h(cc.Prefab)], t.prototype, "skinItem", void 0),
            r([h(cc.PageView)], t.prototype, "pageView", void 0),
            r([h(cc.Node)], t.prototype, "unlockSkin", void 0),
            r([h(cc.Node)], t.prototype, "unlockSkinName", void 0),
            r([h(cc.Node)], t.prototype, "unlockSkinDes", void 0),
            r([h(cc.SpriteAtlas)], t.prototype, "skinAtlas", void 0),
            r([h(cc.SpriteAtlas)], t.prototype, "skinBig", void 0),
            r([f], t)
        );
    })(cc.Component);
o.default = g;
