var t = require;
var e = module;
var o = exports;
var _n18,
    i =
        (this && this.__extends) ||
        ((_n18 = function n(t, e) {
            return (_n18 =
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
            _n18(t, e), (t.prototype = null === e ? Object.create(e) : ((o.prototype = e.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (t, e, o, n) {
            var i,
                c = arguments.length,
                r = c < 3 ? e : null === n ? (n = Object.getOwnPropertyDescriptor(e, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                r = Reflect.decorate(t, e, o, n);
            else
                for (var s = t.length - 1; s >= 0; s--) {
                    (i = t[s]) && (r = (c < 3 ? i(r) : c > 3 ? i(e, o, r) : i(e, o)) || r);
                }
            return c > 3 && r && Object.defineProperty(e, o, r), r;
        };
Object.defineProperty(o, "__esModule", {value: !0}), (o.oyhcrPlaySoundOnLevel = void 0);
var r = t("OyhcrCore"),
    s = cc._decorator,
    a = s.ccclass,
    p = s.property,
    h = (function (t) {
        function e() {
            var e = (null !== t && t.apply(this, arguments)) || this;
            return (e.m_audioClipList = []), e;
        }
        return (
            i(e, t),
            (e.prototype.onPlayAudio = function (t) {
                var e = parseInt(t);
                this.playAudioByIndex(e);
            }),
            (e.prototype.playAudioByIndex = function (t, e) {
                if ((void 0 === t && (t = 0), void 0 === e && (e = !1), !(this.m_audioClipList.length <= 0))) {
                    var o = this.m_audioClipList[t];
                    r.default.AudioManager.playEffect(o, e);
                }
            }),
            c([p(cc.AudioClip)], e.prototype, "m_audioClipList", void 0),
            c([a], e)
        );
    })(cc.Component);
o.oyhcrPlaySoundOnLevel = h;
