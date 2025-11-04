var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.AqqqGameControl = void 0);
var n = e("AqqqGameSound"),
    i = (function () {
        function e() {}
        return (
            (e.getInstance = function () {
                return null == this._instance && ((this._instance = new e()), this._instance.init()), this._instance;
            }),
            (e.prototype.init = function () {
                cc.game.on(cc.game.EVENT_HIDE, function () {
                    n.AqqqGameSound.pauseAll();
                }),
                    cc.game.on(cc.game.EVENT_SHOW, function () {
                        n.AqqqGameSound.resumeAll();
                    });
            }),
            (e.prototype.getShareParam = function () {}),
            e
        );
    })();
o.AqqqGameControl = i;
