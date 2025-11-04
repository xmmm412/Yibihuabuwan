var e = require;
var n = module;
var t = e("kljjwGameData"),
    i = e("kljjwGameModule"),
    o = e("kljjwGameConfig"),
    a = e("Core").Core,
    c = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    r = (e("PlaformConfig").AD_NAME, e("LyConcealAdConfig").LyConcealAdConfig);
cc.Class({
    extends: cc.Component,
    properties: {
        content: cc.Node,
        manShowSprite: cc.Sprite,
        skinScrollView: cc.ScrollView,
        itemTexs: {type: cc.SpriteFrame, default: []},
        itemPrefab: cc.Prefab,
        _nowSelectItem: cc.Node,
        buySkinPriceLacel: cc.Label,
        coinAnim: cc.Animation,
        _isRunCoinAnim: !1
    },
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwMainScene")),
            (this.mkljjwGameManager = cc.find("Canvas").getComponent("kljjwGameManager")),
            this.coinAnim.on("stop", this.coinAnimCall, this);
    },
    start: function start() {
        this.addItemToContent(), this.updatePrice();
    },
    onEnable: function onEnable() {
        a.PlatformCtrl.openConcealAd(r.enter_skin_kljjw);
    },
    coinAnimCall: function coinAnimCall() {
        var e = this;
        this._isRunCoinAnim = !0;
        var n = this.mMainScene.coinLayer.getChildByName("sprite").convertToWorldSpaceAR(cc.v2(0, 0)),
            t = this.isThree ? 3 : 1,
            i = this.coinAnim.node;
        this.coinAnimInit();
        for (
            var o = function o(_o) {
                    var r = i.children[_o],
                        s = r.parent.convertToNodeSpaceAR(n),
                        l = 0.1 * _o;
                    r.runAction(
                        cc.sequence(
                            cc.delayTime(l),
                            cc.moveTo(0.2, cc.v2(s.x, s.y)),
                            cc.callFunc(function () {
                                (r.active = !1),
                                    a.AudioManager.playLocalEffect(c.COMMON, "audio/goldcollect", !1),
                                    e.mMainScene.addCoinNumAnim(50 * t),
                                    _o == i.childrenCount - 1 &&
                                        ((e._isRunCoinAnim = !1),
                                        e.scheduleOnce(function () {
                                            e.mMainScene.addCoinNum(500 * t);
                                        }, 0.5));
                            })
                        )
                    );
                },
                r = 0;
            r < i.childrenCount;
            r++
        ) {
            o(r);
        }
    },
    coinAnimInit: function coinAnimInit() {
        for (var e = 0; e < this.coinAnim.node.childrenCount; e++) {
            this.coinAnim.node.children[e].active = !0;
        }
    },
    updatePrice: function updatePrice(e) {
        var n = 0;
        (n = e || 1e3 + 1500 * parseInt(a.LyCommonUtils.GetLocalStorage(o.LOCAL_DATA_NAMES.BUYSKINNUM, 0))),
            (this.buySkinPriceLacel.string = n + "");
    },
    addItemToContent: function addItemToContent() {
        for (var e = this, n = i.getHavingSkinArray(), o = null, a = 0, c = 0; c < this.itemTexs.length; c++) {
            var r = cc.instantiate(this.itemPrefab);
            r.name = "skinItemPrefab_" + c;
            var s = r.getComponent("kljjwskinItemPrefab"),
                l = c + 1 == t.useSkin,
                m = l,
                d = 1 == n[c];
            m && ((o = r), (a = c + 1), i.loadSprite("gameCharacter/" + (c + 1), this.manShowSprite)),
                s.init(c + 1, this, this.itemTexs[c], m, l, d),
                this.content.addChild(r);
        }
        this.scheduleOnce(function () {
            o && e.playContentAction(o, a);
        }, 0.5);
    },
    updateContent: function updateContent() {
        for (var e = i.getHavingSkinArray(), n = 0; n < this.content.childrenCount; n++) {
            var o = this.content.children[n],
                a = o.getComponent("kljjwskinItemPrefab"),
                c = this._nowSelectItem == o,
                r = 1 == e[n];
            c && i.loadSprite("gameCharacter/" + a._tag, this.manShowSprite);
            var s = n + 1 == t.useSkin;
            a.updateUI(c, s, r);
        }
    },
    onClickExit: function onClickExit() {
        a.AudioManager.playLocalEffect(c.COMMON, "audio/btnClick", !1), this.node.removeFromParent();
    },
    onClickLock: function onClickLock() {
        a.AudioManager.playLocalEffect(c.COMMON, "audio/btnClick", !1);
        var e = parseInt(a.LyCommonUtils.GetLocalStorage(o.LOCAL_DATA_NAMES.BUYSKINNUM, 0)),
            n = 1e3 + 1500 * e;
        if (parseInt(a.LyCommonUtils.GetLocalStorage(o.LOCAL_DATA_NAMES.COIN)) < n)
            this.mMainScene.showToast("金币不足");
        else {
            for (var r = i.getHavingSkinArray(), s = new Array(), l = 0; l < r.length; l++) {
                0 == r[l] && s.push(l);
            }
            if (0 == s.length) console.log("皮肤已经全部解锁....."), this.mMainScene.showToast("已解锁所有皮肤");
            else {
                this.mMainScene.showToast("恭喜解锁新皮肤");
                var m = Math.floor(Math.random() * s.length);
                console.log("解锁皮肤index = ", s[m] + 1), i.addSkin(s[m] + 1);
                var d = this.content.getChildByName("skinItemPrefab_" + s[m]),
                    u = d.getComponent("kljjwskinItemPrefab");
                this.playContentAction(d, s[m] + 1),
                    this.mMainScene.addEarnSkinLayer(s[m] + 1),
                    (this._nowSelectItem = d),
                    (t.useSkin = s[m] + 1),
                    a.LyCommonUtils.SaveLocalStorage(o.LOCAL_DATA_NAMES.USESKIN, t.useSkin),
                    this.updateContent(),
                    this.mMainScene.addCoinNum(-n),
                    (e += 1),
                    a.LyCommonUtils.SaveLocalStorage(o.LOCAL_DATA_NAMES.BUYSKINNUM, e),
                    this.updatePrice(n + 1500),
                    u.playSelectAnim();
                var h = a.LyCommonUtils.GetLocalStorage(o.LOCAL_DATA_NAMES.NEXTSKIN);
                parseInt(h) == s[m] + 1 && i.getNextSkin();
            }
        }
    },
    playContentAction: function playContentAction(e, n) {
        var t = 0;
        n >= 1 && n <= 3 ? (t -= e.height / 2) : n == o._maxSkinIndex && (t += e.height / 2);
        var i = e.convertToWorldSpaceAR(cc.v2(0, 0)),
            a = this.content.convertToNodeSpaceAR(i),
            c = this.skinScrollView.getContentPosition().y + a.y + t,
            r = cc.moveBy(0.3, cc.v2(0, -c));
        r.easing(cc.easeOut(3)), this.content.runAction(r);
    },
    onClickAddCoin: function onClickAddCoin() {
        var e = this;
        a.AudioManager.playLocalEffect(c.COMMON, "audio/btnClick", !1),
            this._isRunCoinAnim ||
                a.PlatformCtrl.openConcealAd(
                    r.all_video,
                    function (n) {
                        n ? e.coinAnim.play() : e.mMainScene.showToast("观看完视频才能获得获得金币哦~");
                    },
                    function () {
                        e.mMainScene.showToast("暂无广告...");
                    }
                );
    }
});
