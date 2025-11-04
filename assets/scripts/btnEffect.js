var e = require;
var t = module;
var o = exports;
var _n8,
    i =
        (this && this.__extends) ||
        ((_n8 = function n(e, t) {
            return (_n8 =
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
            _n8(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a,
    s = cc._decorator,
    c = s.ccclass,
    l = s.property;
(function (e) {
    (e[(e.SCALE = 0)] = "SCALE"),
        (e[(e.FADEIN_AND_SCALE = 1)] = "FADEIN_AND_SCALE"),
        (e[(e.FADE_IN_OUT = 2)] = "FADE_IN_OUT"),
        (e[(e.FADE_IN = 3)] = "FADE_IN"),
        (e[(e.FADE_OUT = 4)] = "FADE_OUT"),
        (e[(e.ROTATE = 5)] = "ROTATE"),
        (e[(e.SHAKE = 6)] = "SHAKE"),
        (e[(e.DELAY = 7)] = "DELAY"),
        (e[(e.SCALE_Y = 8)] = "SCALE_Y");
})(a || (a = {}));
var u = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        return (
            (t.target = null),
            (t.oldScale = 0),
            (t.scaleVal = 1.1),
            (t.effType = a.SCALE),
            (t.delayTime = 2),
            (t.disappearTime = 1),
            (t.scaleTime = 1),
            (t.scaleDelayTime = 0.5),
            t
        );
    }
    return (
        i(t, e),
        (t.prototype.onLoad = function () {
            (this.oldScale = this.node.scale), null == this.target && (this.target = this.node);
        }),
        (t.prototype.onEnable = function () {
            switch (this.effType) {
                case a.SCALE:
                    this.doScaleEfx(this.target);
                    break;
                case a.FADEIN_AND_SCALE:
                    this.doFadeAndScaleEfx(this.target);
                    break;
                case a.FADE_IN_OUT:
                    this.doFadeInOutEfx(this.target);
                    break;
                case a.FADE_IN:
                    this.doFadeInEfx(this.target);
                    break;
                case a.FADE_OUT:
                    this.doFadeOutEfx(this.target);
                    break;
                case a.ROTATE:
                    this.doRotateEfx(this.target);
                    break;
                case a.SHAKE:
                    this.doShakeEfx(this.target);
                    break;
                case a.DELAY:
                    this.doDelayEfx(this.target);
                    break;
                case a.SCALE_Y:
                    this.doScaleYEfx(this.target);
            }
        }),
        (t.prototype.onDisable = function () {
            cc.tween(this.target).stop(),
                cc.Tween.stopAllByTarget(this.target),
                (this.target.scale = this.oldScale),
                (this.target.opacity = 255),
                (this.target.angle = 0);
        }),
        (t.prototype.doScaleEfx = function (e) {
            (e.active = !0),
                (e.scale = this.oldScale),
                cc
                    .tween(e)
                    .repeatForever(
                        cc
                            .tween()
                            .to(this.scaleTime, {scale: this.oldScale * this.scaleVal})
                            .to(this.scaleTime, {scale: this.oldScale})
                            .delay(this.scaleDelayTime)
                    )
                    .start();
        }),
        (t.prototype.doScaleYEfx = function (e) {
            (e.active = !0),
                (e.scale = this.oldScale),
                cc
                    .tween(e)
                    .repeatForever(
                        cc
                            .tween()
                            .to(this.scaleTime, {scaleY: this.oldScale * this.scaleVal})
                            .to(this.scaleTime, {scaleY: this.oldScale})
                    )
                    .start();
        }),
        (t.prototype.doFadeAndScaleEfx = function (e) {
            (e.active = !0),
                (e.opacity = 0),
                (e.scale = this.oldScale),
                cc
                    .tween(e)
                    .to(0.8, {opacity: 255})
                    .repeatForever(
                        cc
                            .tween()
                            .to(this.scaleTime, {scale: this.oldScale * this.scaleVal})
                            .to(this.scaleTime, {scale: this.oldScale})
                    )
                    .start();
        }),
        (t.prototype.doFadeInOutEfx = function (e) {
            (e.active = !0),
                (e.opacity = 255),
                cc
                    .tween(e)
                    .repeatForever(cc.tween().to(1, {opacity: 0}).to(1, {opacity: 255}))
                    .start();
        }),
        (t.prototype.doFadeInEfx = function (e) {
            (e.active = !0),
                (e.opacity = 0),
                cc.tween(e).delay(this.delayTime).to(this.disappearTime, {opacity: 255}).start();
        }),
        (t.prototype.doFadeOutEfx = function (e) {
            (e.active = !0),
                (e.opacity = 255),
                cc.tween(e).delay(this.delayTime).to(this.disappearTime, {opacity: 0}).start();
        }),
        (t.prototype.doRotateEfx = function (e) {
            (e.active = !0), (e.angle = 0), cc.tween(e).by(3, {angle: 360}).repeatForever().start();
        }),
        (t.prototype.doShakeEfx = function (e) {
            (e.active = !0),
                cc
                    .tween(e)
                    .repeatForever(
                        cc
                            .tween()
                            .delay(1)
                            .to(0.05, {angle: 10})
                            .to(0.1, {angle: -10})
                            .to(0.05, {angle: 0})
                            .to(0.05, {angle: 10})
                            .to(0.1, {angle: -10})
                            .to(0.05, {angle: 0})
                            .to(0.05, {angle: 10})
                            .to(0.1, {angle: -10})
                            .to(0.05, {angle: 0})
                            .delay(1.5)
                    )
                    .start();
        }),
        (t.prototype.doDelayEfx = function (e) {
            cc.tween(e).hide().delay(this.delayTime).show().start();
        }),
        r([l(cc.Node)], t.prototype, "target", void 0),
        r(
            [
                l({
                    tooltip: "值越大幅度越小，取值范围0~1",
                    visible: function visible() {
                        return (
                            this.effType == a.FADEIN_AND_SCALE || this.effType == a.SCALE || this.effType == a.SCALE_Y
                        );
                    }
                })
            ],
            t.prototype,
            "scaleVal",
            void 0
        ),
        r([l({type: cc.Enum(a), tooltip: "按钮效果"})], t.prototype, "effType", void 0),
        r(
            [
                l({
                    tooltip: "延迟时间",
                    visible: function visible() {
                        return this.effType == a.DELAY || this.effType == a.FADE_IN || this.effType == a.FADE_OUT;
                    }
                })
            ],
            t.prototype,
            "delayTime",
            void 0
        ),
        r(
            [
                l({
                    tooltip: "消失时间",
                    visible: function visible() {
                        return this.effType == a.FADE_IN || this.effType == a.FADE_OUT;
                    }
                })
            ],
            t.prototype,
            "disappearTime",
            void 0
        ),
        r(
            [
                l({
                    tooltip: "按钮缩放时间",
                    visible: function visible() {
                        return (
                            this.effType == a.FADEIN_AND_SCALE || this.effType == a.SCALE || this.effType == a.SCALE_Y
                        );
                    }
                })
            ],
            t.prototype,
            "scaleTime",
            void 0
        ),
        r(
            [
                l({
                    tooltip: "按钮延迟时间",
                    visible: function visible() {
                        return this.effType == a.SCALE;
                    }
                })
            ],
            t.prototype,
            "scaleDelayTime",
            void 0
        ),
        r([c], t)
    );
})(cc.Component);
o.default = u;
