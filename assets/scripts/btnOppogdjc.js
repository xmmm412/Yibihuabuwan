var e = require;
var t = module;
var o = exports;
var _n9,
    i =
        (this && this.__extends) ||
        ((_n9 = function n(e, t) {
            return (_n9 =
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
            _n9(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    r =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                r = arguments.length,
                a = r < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var s = e.length - 1; s >= 0; s--) {
                    (i = e[s]) && (a = (r < 3 ? i(a) : r > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return r > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = e("PlaformConfig"),
    s = e("ChannelLibContor"),
    c = e("Core"),
    l = e("PlatformChannelCtrl"),
    u = cc._decorator,
    f = u.ccclass,
    d = u.property,
    p = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.mSpriteIcon = null), (t.mNeedLoadPic = !0), (t.mIsLoaded = !1), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                var e = !1;
                c.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.CHANNEL &&
                    "oppoAd" == l.PlatformChannelCtrl.queryPlatform() &&
                    ((e = !0), this.loadPic()),
                    (this.node.active = e);
            }),
            (t.prototype.loadPic = function () {
                if (this.mNeedLoadPic) {
                    var e = "http://oss.leyungame.com/share/lywx/ht/oppogdjc.png",
                        t = this.mSpriteIcon;
                    cc.assetManager.loadRemote(
                        e,
                        function (o, n) {
                            o
                                ? console.error("load _url:", e, " error:", o)
                                : ((t.spriteFrame = new cc.SpriteFrame(n)), (this.mIsLoaded = !0));
                        }.bind(this)
                    );
                } else this.mIsLoaded = !0;
            }),
            (t.prototype.onBtnClicked = function () {
                this.mIsLoaded ? s.ChannelLibContor.JumpToOtherpush() : (this.node.active = !1);
            }),
            r([d(cc.Sprite)], t.prototype, "mSpriteIcon", void 0),
            r([d(cc.Boolean)], t.prototype, "mNeedLoadPic", void 0),
            r([f], t)
        );
    })(cc.Component);
o.default = p;
