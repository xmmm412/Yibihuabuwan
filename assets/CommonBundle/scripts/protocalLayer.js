var t = require;
var e = module;
var o = exports;
var _r9,
    n =
        (this && this.__extends) ||
        ((_r9 = function r(t, e) {
            return (_r9 =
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
            _r9(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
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
    l = c.property,
    p = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (e.contentNode = null), (e.isPrivate = !0), e;
        }
        return (
            n(e, t),
            (e.prototype.start = function () {
                this.updateContent();
            }),
            (e.prototype.onEnable = function () {
                // a.Core.PlatformCtrl.closeBanner();
            }),
            (e.prototype.onDisable = function () {
                // a.Core.PlatformCtrl.openBanner();
            }),
            (e.prototype.updateContent = function () {
                var t = this;
                if (this.isPrivate)
                    for (
                        var e = function e(_e) {
                                var o = "https://oss.leyungame.com/proj_smallgame/gameProp/leyun/p" + (_e + 1) + ".png";
                                setTimeout(function () {
                                    cc.loader.load(o, function (o, r) {
                                        cc.log(
                                            "Should load a texture from external url: " + (r instanceof cc.Texture2D)
                                        );
                                        var n = new cc.SpriteFrame(r);
                                        t.contentNode.children[_e].getComponent(cc.Sprite).spriteFrame = n;
                                    });
                                }, 100 * _e);
                            },
                            o = 0;
                        o < this.contentNode.childrenCount;
                        o++
                    ) {
                        e(o);
                    }
                else {
                    var r = function r(e) {
                        var o = "https://oss.leyungame.com/proj_smallgame/gameProp/prop/a" + (e + 1) + ".png";
                        setTimeout(function () {
                            cc.loader.load(o, function (o, r) {
                                cc.log("Should load a texture from external url: " + (r instanceof cc.Texture2D));
                                var n = new cc.SpriteFrame(r);
                                t.contentNode.children[e].getComponent(cc.Sprite).spriteFrame = n;
                            });
                        }, 100 * e);
                    };
                    for (o = 0; o < this.contentNode.childrenCount; o++) {
                        r(o);
                    }
                }
            }),
            (e.prototype.onClickExit = function () {
                this.node.removeFromParent();
            }),
            i([l(cc.Node)], e.prototype, "contentNode", void 0),
            i([l(cc.Boolean)], e.prototype, "isPrivate", void 0),
            i([s], e)
        );
    })(cc.Component);
o.default = p;
