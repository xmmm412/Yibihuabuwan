var e = require;
var t = module;
var n = e("kljjwGameData");
cc.Class({
    extends: cc.Component,
    properties: {selectEditBox: cc.EditBox},
    start: function start() {},
    onClickEnterGame: function onClickEnterGame() {
        var e = this.selectEditBox.string;
        e.length > 0 && (n.nowLv = parseInt(e)), cc.director.loadScene("mainScene");
    }
});
