var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.ttUtils = void 0);
var n = e("ttConstant"),
    i = (function () {
        function e() {}
        return (
            (e.setKeepScreenOn = function () {
                window.tt.setKeepScreenOn({
                    keepScreenOn: !1,
                    success: function success() {
                        console.log("屏幕常亮已关闭，省电中");
                    },
                    fail: function fail() {
                        console.log("setKeepScreenOn调用失败");
                    }
                });
            }),
            (e.setTouTiaoToTableStatu = function (e) {
                n.ttConstant.ifZhuo || (n.ttConstant.ttZhuo = e);
            }),
            (e.ordinaryObjectEvent = function (e, t) {
                window.tt.reportAnalytics(e, t);
            }),
            e
        );
    })();
o.ttUtils = i;
