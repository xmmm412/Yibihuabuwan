var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.AllGameDatas = void 0);
var n = (function () {
    function e() {}
    return (
        (e.addEnterGameCount = function (t) {
            return (
                e.GAME_ENTER_COUNT[t] ? (e.GAME_ENTER_COUNT[t] += 1) : (e.GAME_ENTER_COUNT[t] = 1), e.GAME_ENTER_COUNT
            );
        }),
        (e.IS_HJ = !1),
        (e.GAME_ENTER_COUNT = {}),
        e
    );
})();
o.AllGameDatas = n;
