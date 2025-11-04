var c = require;
var v = module;
var a = exports;
Object.defineProperty(a, "__esModule", {value: !0});
var e = c("Core"),
    P = c("gameThiefGameConfig"),
    t = (function () {
        function c() {}
        return (
            (c.getLvHintMsg = function (c) {
                for (var v = 0; v < P.default.HINT_DATA.length; v++) {
                    var a = P.default.HINT_DATA[v];
                    if (a.lv == c) return a;
                }
                console.error("没有找到对应数据： ", c);
            }),
            (c.getNowLv = function () {
                var v = e.Core.LyCommonUtils.GetLocalStorage(this.NOW_LV_STR),
                    a = 1;
                return v && v.length > 0 && (a = parseInt(v)), (c.NOW_LV = a), a;
            }),
            (c.addNowLv = function () {
                var v = this.getNowLv();
                return (
                    (v = (v += 1) > P.default.MAX_LV ? P.default.MAX_LV : v),
                    (c.NOW_LV = v),
                    e.Core.LyCommonUtils.SaveLocalStorage(this.NOW_LV_STR, v),
                    v
                );
            }),
            (c.NOW_LV = 1),
            (c.IS_GAME_END = !0),
            (c.IS_SHIELD_TOUCH_ERROR = !1),
            (c.NOW_PASS_LV = 0),
            (c.NOW_LV_STR = "nowLvLocalStr"),
            c
        );
    })();
a.default = t;
