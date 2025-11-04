var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.wxUtils = void 0);
var n = e("GameConstant"),
    i = e("PlaformConfig"),
    r = e("Core"),
    a = e("UserMsgManager"),
    s = e("wxConstant"),
    c = (function () {
        function e() {}
        return (
            (e.requistOpenId = function (e, t) {
                var o = a.UserMsgManager.getUserLocalInfo(),
                    i = {
                        source: "wx",
                        source_id: e,
                        game: n.GameConstant.GAME_NAME,
                        nick_name: o.user_name,
                        user_image: o.user_image
                    };
                r.Core.UtilNet.post("https://gway.leyungame.com/mini/register", i, function (e) {
                    e.data ? (console.log(e.data), t && t(e.data)) : t && t(null);
                });
            }),
            (e.getLocalOpenId = function () {
                var t = n.GameConstant.GAME_NAME + e.OPEN_ID_STR,
                    o = cc.sys.localStorage.getItem(t),
                    i = "";
                return o && o.length > 0 && (i = o), i;
            }),
            (e.setLocalOpenId = function (t) {
                var o = n.GameConstant.GAME_NAME + e.OPEN_ID_STR;
                cc.sys.localStorage.setItem(o, t);
            }),
            (e.createWxUserInfoBtn = function () {
                r.Core.PlatformCtrl.getPlatformType() == i.PLATFORM.WeChatGame && this.needShowUserInfoBtn;
            }),
            (e.hideWxUserInfoBtn = function () {
                this.wxUserBtn &&
                    this.wxTapCall &&
                    (this.wxUserBtn.offTap(this.wxTapCall), this.wxUserBtn.hide(), (this.wxTapCall = null));
            }),
            (e.Share = function (e) {
                var t = s.wxConstant.ShareContent[Math.floor(Math.random() * s.wxConstant.ShareContent.length)],
                    o = s.wxConstant.ShareImageUrl,
                    n = s.wxConstant.ShareImageUrlId,
                    i = "ly_share_time=" + new Date().getTime();
                return (
                    s.wxConstant.OPEN_ID && (i += "&oId=" + s.wxConstant.OPEN_ID),
                    e && (i += "&shareValue=" + e),
                    window.wx.shareAppMessage({title: t, imageUrl: o, imageUrlId: n, query: i}),
                    !0
                );
            }),
            (e.getIsSameDyas = function () {
                var t = r.Core.LyCommonUtils.GetLocalStorage("wx_addays"),
                    o = new Date().getDate(),
                    n = !1;
                return (t && t.length > 0 && (n = parseInt(t) == o)) || e.setnowDays(), n;
            }),
            (e.setnowDays = function () {
                var e = new Date().getDate();
                r.Core.LyCommonUtils.SaveLocalStorage("wx_addays", e + "");
            }),
            (e.getSharetwice = function () {
                var e = 5,
                    t = r.Core.LyCommonUtils.GetLocalStorage("Sharetwice");
                return t && t.length > 0 && (e = parseInt(t)), e;
            }),
            (e.setSharetwice = function (e) {
                r.Core.LyCommonUtils.SaveLocalStorage("Sharetwice", e);
            }),
            (e.OPEN_ID_STR = "opidstrL"),
            (e.wxUserBtn = null),
            (e.wxTapCall = null),
            (e.needShowUserInfoBtn = !0),
            e
        );
    })();
o.wxUtils = c;
