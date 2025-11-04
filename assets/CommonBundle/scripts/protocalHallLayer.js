var t = require;
var e = module;
var o = exports;
var _r8,
    n =
        (this && this.__extends) ||
        ((_r8 = function r(t, e) {
            return (_r8 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (t, e) {
                        t.__proto__ = e;
                    }) ||
                function (t, e) {
                    for (var o in e) {
                        Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                    }
                })(t, e);
        }),
        function (t, e) {
            function o() {
                this.constructor = t;
            }
            _r8(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    i =
        (this && this.__decorate) ||
        function (t, e, o, r) {
            var n,
                i = arguments.length,
                a = i < 3 ? e : null === r ? (r = Object.getOwnPropertyDescriptor(e, o)) : r;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(t, e, o, r);
            else
                for (var c = t.length - 1; c >= 0; c--) {
                    (n = t[c]) && (a = (i < 3 ? n(a) : i > 3 ? n(e, o, a) : n(e, o)) || a);
                }
            return i > 3 && a && Object.defineProperty(e, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = t("Core"),
    c = cc._decorator,
    s = c.ccclass,
    l =
        (c.property,
        (function (t) {
            function e() {
                var e = (null !== t && t.apply(this, arguments)) || this;
                return (e._clickBack = null), e;
            }
            return (
                n(e, t),
                (e.prototype.onLoad = function () {
                    cc.game.addPersistRootNode(this.node),
                        cc.view.setDesignResolutionSize(1080, 1920, cc.ResolutionPolicy.FIXED_WIDTH);
                }),
                (e.prototype.onClickSure = function () {
                    this._clickBack && this._clickBack(),
                        this.node.removeFromParent(),
                        a.Core.LyUtils.setIsShowProtocal();
                }),
                (e.prototype.onClickExit = function () {
                    a.Core.LyUtils.showToast("需要点击同意才能开始游戏哦");
                }),
                (e.prototype.setClickCallback = function (t) {
                    void 0 === t && (t = null), (this._clickBack = t);
                }),
                (e.prototype.onClickUser = function () {
                    a.Core.PlatformCtrl.showUserProLayer();
                }),
                (e.prototype.onClickPrivate = function () {
                    a.Core.PlatformCtrl.showPrivateProLayer();
                }),
                i([s], e)
            );
        })(cc.Component));
o.default = l;
