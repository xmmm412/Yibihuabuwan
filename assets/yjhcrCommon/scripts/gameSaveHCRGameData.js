var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var i = e("Core"),
    a = (function () {
        function e() {}
        return (
            (e.getNowLv = function () {
                var e = i.Core.LyCommonUtils.GetLocalStorage(this.NOW_LV_STR),
                    t = 1;
                return e && e.length > 0 && (t = parseInt(e)), t;
            }),
            (e.addNowLv = function () {
                var t = this.getNowLv();
                (t = (t += 1) > 100 ? 100 : t),
                    (e.NOW_LV = t),
                    i.Core.LyCommonUtils.SaveLocalStorage(this.NOW_LV_STR, t);
            }),
            (e.getHintCount = function () {
                var e = i.Core.LyCommonUtils.GetLocalStorage(this.HINT_COUNT_STR),
                    t = 0;
                return e && e.length > 0 && (t = parseInt(e)), t;
            }),
            (e.addHintCount = function (e) {
                var t = this.getHintCount();
                (t = (t += e) < 0 ? 0 : t), i.Core.LyCommonUtils.SaveLocalStorage(this.HINT_COUNT_STR, t);
            }),
            (e.IS_GAME_OVER = !0),
            (e.IS_GAME_PAUSE = !1),
            (e.NOW_LV = 1),
            (e.NOW_ENTER_LV = 0),
            (e.NOW_LV_STR = "yjhcr_nowLvLocalStr"),
            (e.HINT_COUNT_STR = "yjhcr_hintCountStr"),
            e
        );
    })();
o.default = a;
