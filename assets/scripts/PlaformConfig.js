var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}),
    (o.PlaformConfig = o.LIB_TYPE = o.PLATFORM = o.AD_NAME = void 0),
    (o.AD_NAME = {BANNER: "banner", INTERS: "inters", VIDEO: "video", SPLASH: "splash"}),
    (function (e) {
        (e[(e.UnKnown = 0)] = "UnKnown"),
            (e[(e.Web = 1)] = "Web"),
            (e[(e.H5 = 2)] = "H5"),
            (e[(e.WeChatGame = 12)] = "WeChatGame"),
            (e[(e.BaiduGame = 14)] = "BaiduGame"),
            (e[(e.TouTiaoGame = 15)] = "TouTiaoGame"),
            (e[(e.OppoQuickGame = 100)] = "OppoQuickGame"),
            (e[(e.VivoQuickGame = 101)] = "VivoQuickGame"),
            (e[(e.MiQuickGame = 103)] = "MiQuickGame"),
            (e[(e.QQminiGame = 104)] = "QQminiGame"),
            (e[(e.CHANNEL = 1001)] = "CHANNEL"),
            (e[(e.XINXILIU = 1002)] = "XINXILIU");
    })(o.PLATFORM || (o.PLATFORM = {})),
    (function (e) {
        (e[(e.CHANNEL = 1001)] = "CHANNEL"), (e[(e.XINXILIU = 1002)] = "XINXILIU"), (e[(e.MINI = 1003)] = "MINI");
    })(o.LIB_TYPE || (o.LIB_TYPE = {}));
o.PlaformConfig = function () {};
