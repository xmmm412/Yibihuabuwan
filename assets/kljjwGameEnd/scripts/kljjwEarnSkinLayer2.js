var e = require;
var n = module;
var i = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    o = e("Core").Core,
    a = e("kljjwGameModule");
cc.Class({
    extends: cc.Component,
    properties: {skinSprite: cc.Sprite, nameSprite: cc.Sprite},
    start: function start() {},
    onEnable: function onEnable() {
        o.PlatformCtrl.openConcealAd(LyConcealAdConfig.enter_getSkin_kljjw);
    },
    updateUI: function updateUI(e) {
        a.loadSprite("gameCharacter/" + e, this.skinSprite), a.loadSprite("gameCharacter/tg_name" + e, this.nameSprite);
    },
    onClickHome: function onClickHome() {
        o.AudioManager.playLocalEffect(i.COMMON, "audio/btnClick", !1), this.node.removeFromParent();
    }
});
