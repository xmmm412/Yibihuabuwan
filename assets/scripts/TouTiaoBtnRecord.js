var e = require;
var t = module;
var o = exports;
var _n4,
    i =
        (this && this.__extends) ||
        ((_n4 = function n(e, t) {
            return (_n4 =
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
            _n4(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
    s = e("Core"),
    c = e("ToutiaoGameRecorderTs"),
    l = cc._decorator,
    u = l.ccclass,
    f = l.property,
    d = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.buttonState = null), (t.spfbuttonState = []), (t.currentState = null), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {
                (this.currentState = c.ToutiaoGameRecorderTs.getCurrentState()),
                    s.Core.PlatformCtrl.getPlatformType() == a.PLATFORM.TouTiaoGame
                        ? this.addListener()
                        : (this.node.active = !1);
            }),
            (t.prototype.start = function () {}),
            (t.prototype.onEnable = function () {
                this.updateButton();
            }),
            (t.prototype.onDestroy = function () {
                this.clearListener();
            }),
            (t.prototype.addListener = function () {
                c.ToutiaoGameRecorderTs.recorderTTEvent.on(c.ToutiaoGameRecorderTs.EventName, this.updateButton, this);
            }),
            (t.prototype.clearListener = function () {
                c.ToutiaoGameRecorderTs.recorderTTEvent.off(c.ToutiaoGameRecorderTs.EventName, this.updateButton, this);
            }),
            (t.prototype.updateButton = function () {
                var e = c.ToutiaoGameRecorderTs.getCurrentState();
                this.currentState = e;
                var t = this.spfbuttonState[0];
                switch (e) {
                    case 0:
                        t = this.spfbuttonState[0];
                        break;
                    case 4:
                        t = this.spfbuttonState[2];
                        break;
                    case 2:
                        t = this.spfbuttonState[0];
                        break;
                    case 1:
                        t = this.spfbuttonState[1];
                }
                this.buttonState.spriteFrame = t;
            }),
            (t.prototype.onClickBtn = function () {
                var e = this.currentState;
                switch ((console.log("statt", e), e)) {
                    case 0:
                    case 2:
                        c.ToutiaoGameRecorderTs.startRecord();
                        break;
                    case 4:
                        c.ToutiaoGameRecorderTs.shareVideo();
                        break;
                    case 1:
                        c.ToutiaoGameRecorderTs.stopRecord();
                }
            }),
            r([f(cc.Sprite)], t.prototype, "buttonState", void 0),
            r([f(cc.SpriteFrame)], t.prototype, "spfbuttonState", void 0),
            r([u], t)
        );
    })(cc.Component);
o.default = d;
