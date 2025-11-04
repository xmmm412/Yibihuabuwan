var e = require;
var t = module;
var o = {
    NATIVE_LAB_SUB_Y: 6,
    NOTCH_SCREEN_LOW_RATE: 1.86,
    NOTCH_SCREEN_SUB_Y: 70,
    adapterScreen: function adapterScreen() {
        var e = cc.Canvas.instance,
            t = e.designResolution.height / e.designResolution.width;
        cc.winSize.height / cc.winSize.width > t
            ? ((e.fitHeight = !1), (e.fitWidth = !0))
            : ((e.fitHeight = !0), (e.fitWidth = !1));
    },
    adapterNotchScreen: function adapterNotchScreen(e) {
        if ((void 0 === e && (e = []), cc.winSize.height / cc.winSize.width > o.NOTCH_SCREEN_LOW_RATE))
            for (var t = 0; t < e.length; t++) {
                var n = e[t];
                n && "number" == typeof n.y && (n.y = n.y - o.NOTCH_SCREEN_SUB_Y);
            }
    },
    adapterMaskAlpha: function adapterMaskAlpha(e) {
        void 0 === e && (e = []);
        for (var t = 0; t < e.length; t++) {
            var o = e[t];
            o &&
                "number" == typeof o.alphaThreshold &&
                ("2.1.1" === cc.ENGINE_VERSION
                    ? (o.alphaThreshold = 1)
                    : "2.1.0" === cc.ENGINE_VERSION || "2.0.9" === cc.ENGINE_VERSION
                    ? (o.alphaThreshold = 0)
                    : (o.alphaThreshold = 1));
        }
    }
};
t.exports = o;
