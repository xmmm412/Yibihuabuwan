var e = require;
var t = module;
var o = exports;
const { subGame } = require("./SubGame");
var _n5,
    i =
        (this && this.__extends) ||
        ((_n5 = function n(e, t) {
            return (_n5 =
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
            _n5(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    r = e("PlaformConfig"),
    s = e("Core"),
    l = e("AllGameDatas"),
    d = e("AllGameConfigs"),
    u = e("AqqqCommon"),
    p = e("AqqqGameGoods"),
    f = e("AqqqGameLogic"),
    h = e("AqqqGameSound"),
    m = cc._decorator,
    y = m.ccclass,
    g = m.property,
    q = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.gameLogic = null),
                (t.pauseView = null),
                (t.winNode = null),
                (t.failNode = null),
                (t.winRole = null),
                (t.failRole = null),
                (t.caidai = null),
                (t.title = null),
                (t.heart = null),
                (t.game_icon_bgSkin = null),
                (t.game_shuzi_bg = null),
                (t.ttVideoIcon = null),
                (t.doubleHandle = null),
                (t.mStrADbanner = "banner"),
                (t.mStrADpause = "pause"),
                (t.mStrADfail = "level_fail"),
                (t.mStrADwin = "level_win"),
                (t.mStrADts = "game_tips"),
                (t.mStrADpf = "game_pf"),
                (t.mStrADdouble = "game_double"),
                t
            );
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                this.node.on("win", this.win, this),
                    this.node.on("fail", this.fail, this),
                    (this.heart.node.zIndex = 10);
            }),
            (t.prototype.start = function () {
                this.loadGame();
                    // s.Core.PlatformCtrl.closeBanner(),
                    // s.Core.PlatformCtrl.getPlatformType() != r.PLATFORM.TouTiaoGame || l.AllGameDatas.IS_HJ
                        // ? ((this.ttVideoIcon.active = !1),
                        //   (this.game_shuzi_bg.active = !0))
                        // : ((this.game_shuzi_bg.active = !1),
                        //   (this.game_icon_bgSkin.active = !1),
                        //   (this.ttVideoIcon.active = !0));
            }),
            (t.prototype.onDestroy = function () {
                this.node.off("win", this.win, this),
                    this.node.off("fail", this.fail, this);
                    // s.Core.PlatformCtrl.openBanner();
            }),
            (t.prototype.btnClick = function () {
                h.AqqqGameSound.playButtonEffect();
            }),
            (t.prototype.share = function () {}),
            (t.prototype.trySkin = function () {
                var e = this;
                subGame.showVideo((status)=>
                    {
                        console.log("广告结束,获得奖励" + status);
                        for (
                                var o = [], n = s.Core.PlatformCtrl.getPlatformType() == r.PLATFORM.TouTiaoGame, i = 0;
                                i < u.default.SKINNum;
                                i++
                            ) {
                                if (p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Skin_1 + i) < 1) {
                                    var c = i + 1;
                                    if (n && (2 == c || 9 == c || 10 == c || 1 == c)) continue;
                                    o.push(c);
                                }
                            }
                            o.length > 0 && ((c = o[Math.floor(Math.random() * o.length)]), e.gameLogic.changeSkin(c));
                    }," ");

                // s.Core.PlatformCtrl.openConcealAd(
                //     a.LyConcealAdConfig.all_video,
                //     function (t) {
                //         if (t) {
                //             for (
                //                 var o = [], n = s.Core.PlatformCtrl.getPlatformType() == r.PLATFORM.TouTiaoGame, i = 0;
                //                 i < u.default.SKINNum;
                //                 i++
                //             ) {
                //                 if (p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Skin_1 + i) < 1) {
                //                     var c = i + 1;
                //                     if (n && (2 == c || 9 == c || 10 == c || 1 == c)) continue;
                //                     o.push(c);
                //                 }
                //             }
                //             o.length > 0 && ((c = o[Math.floor(Math.random() * o.length)]), e.gameLogic.changeSkin(c));
                //         } else u.default.showToast("需要看完视频才能获得皮肤试用哦！");
                //     },
                //     function () {
                //         u.default.showToast("暂无广告");
                //     }
                // );
            }),
            (t.prototype.guide = function () {
                this.gameLogic.hideHint();
            }),
            (t.prototype.win = function (e) {
                console.log("成功");
                var t = this;
                s.Core.PlatformCtrl.stopRecord(!l.AllGameDatas.IS_HJ),
                    (function () {
                        s.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.enter_end_aqqq),
                            s.Core.AudioManager.playLocalEffect(d.AQQQ_BUNDLE_NAMES.COMMON, "audio/success");
                        var o = e.detail.star,
                            n = e.detail.gold,
                            i = e.detail.pos;
                        t.heart.node.setPosition(t.gameLogic.node.convertToNodeSpaceAR(i)),
                            (t.heart.node.active = !0),
                            t.scheduleOnce(function () {
                                t.winNode.active = !0;
                                const caidaiAni = this.caidai.getComponent(sp.Skeleton);
                                caidaiAni.setAnimation(0, "idle1", false);
                                caidaiAni.addAnimation(0, "idle2", true);
                                const skeleton = this.winRole.getComponent(sp.Skeleton);
                                skeleton.setAnimation(0, "shengli1", false);
                                skeleton.addAnimation(0, "shengli2", true);
                                try {
                                    cc.find("win/z", t.node).getComponent(cc.Animation).play();
                                    for (
                                        var e = cc.find("win/z/kuan/win_fenshu_bg", t.node),
                                            i = e.getChildByName("stars"),
                                            c = 0;
                                        c < o;
                                        c++
                                    ) {
                                        i.children[c].active = !0;
                                    }
                                    (e
                                        .getChildByName("win_huode_bg")
                                        .getChildByName("tagcopy")
                                        .getComponent(cc.Label).string = "+" + n),
                                        (s.Core.PlatformCtrl.isAdReady(r.AD_NAME.VIDEO) && l.AllGameDatas.IS_HJ) ||
                                            (e.getChildByName("win_xuanyao_bg").active = !1),
                                        (t.winNode.getChildByName("win_xuanyao_bg").active = !1),
                                        parseInt(u.default.currentLvlNum) == u.default.MAXChapter &&
                                            ((t.winNode.getChildByName("ctn_btn").active = !1),
                                            (t.winNode.getChildByName("stp_btn").x = 0));
                                } catch (a) {
                                    console.log(a);
                                }
                            }, 1.2),
                            setTimeout(() => {
                                    subGame.showInter((isShowed) => {
                                    console.log("播放插屏" + isShowed);
                                }, " ");
                            }, 1700);
                            t.submitScore();
                            // (t.doubleHandle = function () {
                            //     s.Core.PlatformCtrl.openConcealAd(
                            //         a.LyConcealAdConfig.all_video,
                            //         function (e) {
                            //             e
                            //                 ? (p.AqqqGameGoods.addGoodsNum(p.AqqqGameGoods.GoodsId_Gold, n),
                            //                   u.default.showToast("已获得奖励!"))
                            //                 : u.default.showToast("需要看完视频才能获得奖励哦！");
                            //         },
                            //         function () {
                            //             u.default.showToast("暂时没有视频哦");
                            //         }
                            //     ),
                            //         (t.doubleHandle = null);
                            // });
                    })();
            }),
            (t.prototype.hideWin = function () {
                (this.winNode.active = !1), this.heart.resetSystem(), (this.heart.node.active = !1);
                try {
                    cc.find("win/z", this.node).opacity = 0;
                    for (
                        var e = cc.find("win/z/kuan/win_fenshu_bg", this.node), t = e.getChildByName("stars"), o = 0;
                        o < 3;
                        o++
                    ) {
                        t.children[o].active = !1;
                    }
                    (e.getChildByName("win_xuanyao_bg").active = !0),
                        (this.winNode.getChildByName("win_xuanyao_bg").active = !0);
                } catch (n) {
                    console.log(n);
                }
            }),
            (t.prototype.doubleGet = function () {
                s.Core.PlatformCtrl.isAdReady(r.AD_NAME.VIDEO) && this.doubleHandle && this.doubleHandle();
            }),
            (t.prototype.fail = function () {
                console.log("失败");
                // s.Core.PlatformCtrl.stopRecord(!l.AllGameDatas.IS_HJ),
                    s.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.enter_end_aqqq),
                    s.Core.AudioManager.playLocalEffect(d.AQQQ_BUNDLE_NAMES.COMMON, "audio/fail"),
                    (this.failNode.getChildByName("lose_qiuzhu_bg").active = !1),
                    (this.failNode.active = !0),
                    cc.find("fail/z", this.node).getComponent(cc.Animation).play();
            }),
            (t.prototype.hiedFail = function () {
                (cc.find("fail/z", this.node).opacity = 0),
                    (this.failNode.getChildByName("lose_qiuzhu_bg").active = !0),
                    (this.failNode.active = !1);
            }),
            (t.prototype.showPauseView = function () {
                s.Core.PlatformCtrl.openConcealAd(a.LyConcealAdConfig.enter_pause_aqqq),
                    s.Core.PlatformCtrl.pauseRecord(),
                    (this.pauseView.active = !0);
            }),
            (t.prototype.hidePauseView = function () {
                s.Core.PlatformCtrl.resumeRecord(), (this.pauseView.active = !1);
            }),
            (t.prototype.backToHall = function () {
                // s.Core.PlatformCtrl.closeBanner(),
                    s.Core.PlatformCtrl.stopRecord(!1),
                    cc.director.loadScene("aqqqMain");
            }),
            (t.prototype.restartGame = function (e) {
                e && s.Core.PlatformCtrl.stopRecord(!1), this.clear(), this.loadGame();
            }),
            (t.prototype.backHome = function () {
                subGame.backHome();
            }),
            (t.prototype.nextChapter = function () {
                if(u.default.currentLvlNum>=120)
                {
                    u.default.currentLvlNum=0;
                }
                u.default.currentLvlNum+=1;
                subGame.saveLevel("LOVEBALLS",u.default.currentLvlNum);
                // cc.sys.localStorage.setItem("lastLevel",parseInt(u.default.currentLvlNum) + 1);
                // (u.default.currentLvlNum = (parseInt(u.default.currentLvlNum) + 1).toString()), 
                this.restartGame(null);
            }),
            (t.prototype.loadGame = function () {
                var e = this;
                (this.title.string = "LV "+u.default.currentLvlNum),
                    // setTimeout(function () {
                    //     s.Core.PlatformCtrl.openRecord();
                    // }, 100),
                    s.Core.ResLoader.load(
                        d.AQQQ_BUNDLE_NAMES.MAP,
                        "chapter/blockLayer" + u.default.currentLvlNum,
                        function (t) {
                            var o = cc.instantiate(t);
                            e.gameLogic.setBlockLayer(o);
                        },
                        cc.Prefab
                    ),
                    "1" == u.default.currentLvlNum &&
                        ((this.gameLogic.enableHint = !0),
                        this.gameLogic.showHint(),
                        (cc.find("guide", this.node).active = !0));
            }),
            (t.prototype.clear = function () {
                this.gameLogic.clear();
            }),
            (t.prototype.submitScore = function () {
                for (var e = 1; e < p.AqqqGameGoods.GoodsId_Chapter.length; e++) {
                    p.AqqqGameGoods.getGoodsNum(p.AqqqGameGoods.GoodsId_Chapter[e]);
                }
            }),
            c([g(f.default)], t.prototype, "gameLogic", void 0),
            c([g(cc.Node)], t.prototype, "pauseView", void 0),
            c([g(cc.Node)], t.prototype, "winNode", void 0),
            c([g(cc.Node)], t.prototype, "failNode", void 0),
            c([g(sp.Skeleton)], t.prototype, "winRole", void 0),
            c([g(sp.Skeleton)], t.prototype, "failRole", void 0),
            c([g(sp.Skeleton)], t.prototype, "caidai", void 0),
            c([g(cc.Label)], t.prototype, "title", void 0),
            c([g(cc.ParticleSystem)], t.prototype, "heart", void 0),
            c([g(cc.Node)], t.prototype, "game_icon_bgSkin", void 0),
            c([g(cc.Node)], t.prototype, "game_shuzi_bg", void 0),
            c([g(cc.Node)], t.prototype, "ttVideoIcon", void 0),
            c([y], t)
        );
    })(cc.Component);
o.default = q;
