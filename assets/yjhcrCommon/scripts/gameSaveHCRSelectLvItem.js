var e = require;
var t = module;
var o = exports;
var _i5,
    a =
        (this && this.__extends) ||
        ((_i5 = function i(e, t) {
            return (_i5 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (e, t) {
                        e.__proto__ = t;
                    }) ||
                function (e, t) {
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function o() {
                this.constructor = e;
            }
            _i5(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    n =
        (this && this.__decorate) ||
        function (e, t, o, i) {
            var a,
                n = arguments.length,
                c = n < 3 ? t : null === i ? (i = Object.getOwnPropertyDescriptor(t, o)) : i;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                c = Reflect.decorate(e, t, o, i);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (a = e[r]) && (c = (n < 3 ? a(c) : n > 3 ? a(t, o, c) : a(t, o)) || c);
                }
            return n > 3 && c && Object.defineProperty(t, o, c), c;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var c = e("Core"),
    r = e("gameSaveHCRGameData"),
    s = e("gameSaveHCRGameUtils"),
    l = e("gameSaveHCRViewControl"),
    d = cc._decorator,
    p = d.ccclass,
    m = d.property,
    f = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (
                (t.lvLabel = null),
                (t.lvLabel2 = null),
                (t.lockNode = null),
                (t.unlockNode = null),
                (t.newNode = null),
                (t.finishNode = null),
                (t.lockSpNode = null),
                (t.videoSpNode = null),
                (t._ids = 0),
                t
            );
        }
        return (
            a(t, e),
            (t.prototype.start = function () {}),
            (t.prototype.init = function (e) {
                (this._ids = e),
                    (this.lvLabel.string = e),
                    (this.lvLabel2.string = e),
                    (this.newNode.active = e == r.default.NOW_LV),
                    (this.lockNode.active = e < r.default.NOW_LV),
                    (this.unlockNode.active = e > r.default.NOW_LV),
                    (this.lockSpNode.active = !0);
            }),
            (t.prototype.updateUI = function () {
                var e = this._ids;
                (this.newNode.active = e == r.default.NOW_LV),
                    (this.lockNode.active = e < r.default.NOW_LV),
                    (this.unlockNode.active = e > r.default.NOW_LV);
            }),
            (t.prototype.onClickItem = function () {
                s.default.openEffect("click"),
                    c.Core.PlatformCtrl.closeExpressAd(),
                    l.default.getManager(l.GAME_STATU.MAIN).setGameStatu(l.GAME_STATU.GAME, this._ids);
            }),
            (t.prototype.onClickVideoItem = function () {
                c.Core.LyUtils.showToast("请先通关前面的关卡");
            }),
            n([m(cc.Label)], t.prototype, "lvLabel", void 0),
            n([m(cc.Label)], t.prototype, "lvLabel2", void 0),
            n([m(cc.Node)], t.prototype, "lockNode", void 0),
            n([m(cc.Node)], t.prototype, "unlockNode", void 0),
            n([m(cc.Node)], t.prototype, "newNode", void 0),
            n([m(cc.Node)], t.prototype, "finishNode", void 0),
            n([m(cc.Node)], t.prototype, "lockSpNode", void 0),
            n([m(cc.Node)], t.prototype, "videoSpNode", void 0),
            n([p], t)
        );
    })(cc.Component);
o.default = f;
