var e = require;
var t = module;
var o = e("PlaformConfig").PLATFORM,
    n = e("Core").Core;
cc.Class({
    extends: cc.Component,
    properties: {adUnitId: {default: "46166272c9dac45ba8ecc98b9d5f8412"}},
    onLoad: function onLoad() {
        this.node.active = n.PlatformCtrl.getPlatformType() == o.QQminiGame;
    },
    onClickBtnAppAd: function onClickBtnAppAd() {
        var e = qq.createAppBox({adUnitId: this.adUnitId});
        e.load().then(function () {
            e.show();
        });
    }
});
