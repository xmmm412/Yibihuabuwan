var e = require;
var t = module;
var o = {
    vibrateAndJitterInterval: null,
    persistNode: null,
    startVibrate: function startVibrate(e) {
        cc.sys.isNative ? cc.sys.os === cc.sys.OS_ANDROID || (cc.sys.os, cc.sys.OS_IOS) : navigator.vibrate(1e3 * e);
    },
    stopVibrate: function stopVibrate() {
        if (!cc.sys.isNative)
            return (
                this.vibrateAndJitterInterval && clearInterval(this.vibrateAndJitterInterval), void navigator.vibrate(0)
            );
        cc.sys.os === cc.sys.OS_ANDROID || (cc.sys.os, cc.sys.OS_IOS);
    },
    delayStopVibrateJitter: function delayStopVibrateJitter(e, t) {
        if (cc.sys.isNative) cc.sys.os === cc.sys.OS_ANDROID || (cc.sys.os, cc.sys.OS_IOS);
        else if ("vibrate" in navigator) {
            var o = this;
            o.startVibrate(e),
                o.startSceneJitter(t),
                (this.vibrateAndJitterInterval = setInterval(function () {
                    o.stopVibrate(), o.stopSceneJitter();
                }, 1e3 * e));
        }
    },
    stopSceneJitter: function stopSceneJitter() {
        this.persistNode.stopAllActions(),
            (this.persistNode.x = 0),
            (this.persistNode.y = 0),
            (this.persistNode = null);
    },
    startSceneJitter: function startSceneJitter(e) {
        var t = this;
        this.persistNode = e;
        var o = cc.delayTime(1 / 30),
            n = cc.callFunc(function () {
                var e = 20 * Math.random() - 10,
                    o = 20 * Math.random() - 10;
                (t.persistNode.x = e), (t.persistNode.y = o);
            }),
            i = cc.sequence(o, n);
        this.persistNode.runAction(cc.repeatForever(i));
    }
};
t.exports = o;
