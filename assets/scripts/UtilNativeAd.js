var e = require;
var t = module;
var o = {
    inited: !1,
    init: function init() {
        cc.sys.platform == cc.sys.ANDROID && "function" == typeof ly.loadExpressAd && ((o.inited = !0), this.loadAd());
    },
    showAd: function showAd() {
        if (o.inited) {
            var e,
                t = cc.find("Canvas"),
                n = 1e3 / t.width,
                i = 1e3 / t.height;
            e = t.height / t.width > 1.78 ? 110 : 80;
            var r = (t.height / 1920) * 924,
                a = t.height / 2 + (350 - r / 2);
            ly.openExpressAd("express", (t.width - 2 * e) * n, a * i, e * n, (t.height - a + 15) * i);
        }
    },
    loadAd: function loadAd() {
        if (o.inited) {
            var e,
                t = cc.find("Canvas"),
                n = 1e3 / t.width,
                i = 1e3 / t.height;
            e = t.height / t.width > 1.78 ? 110 : 80;
            var r = t.height / 2 - 112;
            console.log("原生广告进来"), ly.loadExpressAd("express", (t.width - 2 * e) * n, r * i);
        }
    },
    closeAd: function closeAd() {
        o.inited && (ly.closeAd("express"), this.loadAd());
    }
};
t.exports = o;
