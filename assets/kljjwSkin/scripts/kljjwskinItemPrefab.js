var e = require;
var n = module;
var t = e("kljjwGameData"),
    i = (e("kljjwGameModule"), e("kljjwGameConfig")),
    o = e("Core").Core,
    a = e("AllGameConfigs").KLJJW_BUNDLE_NAMES;
cc.Class({
    extends: cc.Component,
    properties: {
        unSelect: cc.Node,
        select: cc.Node,
        use: cc.Node,
        itemSprite: cc.Sprite,
        lock: cc.Node,
        _tag: 1,
        _locked: !1
    },
    start: function start() {},
    init: function init(e, n, t, i, o, a) {
        (this._tag = e), (this._parentJs = n), (this.itemSprite.spriteFrame = t), this.updateUI(i, o, a);
    },
    updateUI: function updateUI(e, n, t) {
        (this.unSelect.active = !e),
            (this.select.active = e),
            (this.lock.active = !t),
            (this.use.active = n),
            (this._locked = t);
    },
    playSelectAnim: function playSelectAnim() {
        this.select.runAction(cc.sequence(cc.fadeOut(0.3), cc.fadeIn(0.3), cc.fadeOut(0.3), cc.fadeIn(0.3)));
    },
    onClickItem: function onClickItem() {
        this._parentJs._nowSelectItem != this.node &&
            (o.AudioManager.playLocalEffect(a.COMMON, "audio/btnClick", !1),
            this._locked
                ? ((t.useSkin = this._tag),
                  o.LyCommonUtils.SaveLocalStorage(i.LOCAL_DATA_NAMES.USESKIN, t.useSkin),
                  this._parentJs.mkljjwGameManager.updateAllManSkin(),
                  (this._parentJs._nowSelectItem = this.node),
                  this._parentJs.updateContent())
                : this._parentJs.mMainScene.showToast("皮肤未解锁"));
    }
});
