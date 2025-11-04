var e = require;
var t = module;
var r = exports;
Object.defineProperty(r, "__esModule", {value: !0});
var n = e("OyhcrPlatformConfig"),
    i = e("OyhcrPlatformManager"),
    a = e("Core"),
    o = (function () {
        function e() {}
        return (
            (e.PopupManager = a.Core.PopupManager),
            (e.PopupCacheMode = a.Core.PopupCacheMode),
            (e.AudioManager = a.Core.AudioManager),
            (e.EventManager = a.Core.EventManager),
            (e.SceneManager = a.Core.SceneNavigator),
            (e.OyhcrPlatformManager = i.default),
            (e.OyhcrPlatformConfig = {PLATFORM: n.PLATFORM, SDK_TYPE: n.SDK_TYPE, REPORT_KEY: n.REPORT_KEY}),
            (e.MD5_ENCRYPT = a.Core.MD5_ENCRYPT),
            (e.BASE64_ENCRYPT = a.Core.Base64),
            (e._FIRST_GAMEBG_MUSIC = 1),
            e
        );
    })();
r.default = o;
