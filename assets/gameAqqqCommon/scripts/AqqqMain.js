const { subGame } = require("./SubGame");

var e = require;
var t = module;
var o = exports;
var _n6,
    i =
        (this && this.__extends) ||
        ((_n6 = function n(e, t) {
            return (_n6 =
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
            _n6(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = e("LyConcealAdConfig"),
    r = e("Core"),
    s = e("AllGameDatas"),
    l = e("AllGameConfigs"),
    d = e("LoadBundleConfigs"),
    u = e("AqqqCommon"),
    p = e("AqqqGameGoods"),
    f = e("AqqqGameSound"),
    h = cc._decorator,
    m = h.ccclass,
    y = h.property,
    g = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.gold = null),
                (t.partical = null),
                (t.exitNode = null),
                (t.logoSprite = null),
                (t.hejiNodes = null),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                var e = this;
                f.AqqqGameSound.init();
                p.AqqqGameGoods.init(),
                    this.node.on("gameStart", this.gameStart, this),
                    this.scheduleOnce(function () {
                        e.partical.active = !0;
                    }, 0.4),
                    // r.Core.PlatformCtrl.openBanner(),
                    s.AllGameDatas.IS_HJ
                        ? (this.hejiNodes.active = !1)
                        : ((this.exitNode.active = !1),
                          r.Core.ResLoader.load(
                              d.BUNDLE_NAMES.COMMON,
                              "Common/tex/logo",
                              function (t) {
                                //   e.logoSprite.spriteFrame = t;
                              },
                              cc.SpriteFrame
                          ));
                        //   this.startBtnClick();
                subGame.getLevel("LOVEBALLS",(levelCount)=>
                {
                    u.default.currentLvlNum=levelCount;
                    console.log("关卡：",u.default.currentLvlNum);
                    this.enterGame();
                })
                // u.default.currentLvlNum=1;
                // console.log("关卡：",u.default.currentLvlNum);
                // this.enterGame();
            }),
            (t.prototype.start = function () {
                this.processData(),
                    this.initMusic(),
                    r.Core.AudioManager.playLocalMusic(l.AQQQ_BUNDLE_NAMES.COMMON, "audio/BGM");
            }),
            (t.prototype.onDestroy = function () {
                this.node.off("gameStart", this.gameStart, this);
            }),
            (t.prototype.startBtnClick = function () {
                // var e = this;
                // f.AqqqGameSound.playButtonEffect(),
                //     r.Core.ResLoader.load(l.AQQQ_BUNDLE_NAMES.MAIN, "prefab/chapterView", function (t) {
                //         var o = cc.instantiate(t);
                //         e.node.addChild(o);
                //     });
            }),
            (t.prototype.skinBtnClick = function () {
                var e = this;
                f.AqqqGameSound.playButtonEffect(),
                    r.Core.ResLoader.load(l.AQQQ_BUNDLE_NAMES.SKIN, "prefab/skin", function (t) {
                        var o = cc.instantiate(t);
                        e.node.addChild(o);
                    });
            }),
            (t.prototype.rankBtnClick = function () {
                f.AqqqGameSound.playButtonEffect(), (this.node.getChildByName("rank").active = !0);
            }),
            (t.prototype.initMusic = function () {
                var e = r.Core.AudioManager.musicVolume > 0;
                (this.node
                    .getChildByName("btnLayout")
                    .getChildByName("main_icon_bgMusic")
                    .children[2].getComponent(cc.Label).string = e ? "Sound/on" : "Sound/Off"),
                    (this.node.getChildByName("btnLayout").getChildByName("main_icon_bgMusic").children[0].active = e),
                    (this.node.getChildByName("btnLayout").getChildByName("main_icon_bgMusic").children[1].active = !e);
            }),
            (t.prototype.onClickMusic = function () {
                f.AqqqGameSound.playButtonEffect();
                var e = r.Core.AudioManager.musicVolume > 0,
                    t = e ? 0 : 1;
                r.Core.AudioManager.setMusicVolume(t),
                    (e = !e),
                    (this.node
                        .getChildByName("btnLayout")
                        .getChildByName("main_icon_bgMusic")
                        .children[2].getComponent(cc.Label).string = e ? "Sound/on" : "Sound/Off"),
                    (this.node.getChildByName("btnLayout").getChildByName("main_icon_bgMusic").children[0].active = e),
                    (this.node.getChildByName("btnLayout").getChildByName("main_icon_bgMusic").children[1].active = !e);
            }),
            (t.prototype.processData = function () {
                var e = p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Gold);
                this.gold.string = e.toString();
            }),
            (t.prototype.gameStart = function (e) {
                // (u.default.currentLvlNum = 1),
                console.log("关卡数",e.detail);
                    // r.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.click_begin_aqqq),
                    cc.director.loadScene("aqqqGame");
            }),
            (t.prototype.enterGame= function () {
                // var lastLevel=1;
                // var lastLevel=cc.sys.localStorage.getItem("lastLevel");
                // var curLevel=lastLevel;
                // (u.default.currentLvlNum = curLevel),
                // console.log("关卡数",curLevel);
                // subGame.getLevel("LOVEBALLS",(levelCount)=>
                // {
                //     u.default.currentLvlNum=levelCount;
                // })
                cc.director.loadScene("aqqqGame");
            }),
            (t.prototype.onClickExit = function () {
                f.AqqqGameSound.playButtonEffect(),
                    (cc.director.getPhysicsManager().enabled = !1),
                    l.AllGameConfigs.toHomeScene(l.ALL_GAME_NAME.aqqq);
            }),
            c([y(cc.Label)], t.prototype, "gold", void 0),
            c([y(cc.Node)], t.prototype, "partical", void 0),
            c([y(cc.Node)], t.prototype, "exitNode", void 0),
            c([y(cc.Sprite)], t.prototype, "logoSprite", void 0),
            c([y(cc.Node)], t.prototype, "hejiNodes", void 0),
            c([m], t)
        );
    })(cc.Component);
o.default = g;
