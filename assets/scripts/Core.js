var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.Core = void 0);
var n = e("ResLoaderMgr"),
    i = e("AudioManager"),
    r = e("PlatformCtrl"),
    a = e("LyUtils"),
    s = e("UtilNet"),
    c = e("md5Encrypt"),
    l = e("base64"),
    u = e("PopupBase"),
    f = e("PopupManager"),
    d = e("EventManager"),
    p = e("SceneNavigator"),
    h = (function () {
        function e() {}
        return (
            (e.ResLoader = n.ResLoader),
            (e.AudioManager = i.default),
            (e.PlatformCtrl = r.PlatformCtrl),
            (e.PopupBase = u.default),
            (e.PopupCacheMode = f.PopupCacheMode),
            (e.EventManager = d.default),
            (e.PopupManager = f.default),
            (e.SceneNavigator = p.default),
            (e.LyUtils = a.LyUtils),
            (e.LyCommonUtils = a.LyCommonUtils),
            (e.UtilNet = s),
            (e.MD5_ENCRYPT = c),
            (e.Base64 = l),
            e
        );
    })();
o.Core = h;
