var c = require;
var v = module;
var a = exports;
var _e10,
    P =
        (this && this.__extends) ||
        ((_e10 = function e(c, v) {
            return (_e10 =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (c, v) {
                        c.__proto__ = v;
                    }) ||
                function (c, v) {
                    for (var a in v) {
                        Object.prototype.hasOwnProperty.call(v, a) && (c[a] = v[a]);
                    }
                })(c, v);
        }),
        function (c, v) {
            function a() {
                this.constructor = c;
            }
            _e10(c, v), (c.prototype = null === v ? Object.create(v) : ((a.prototype = v.prototype), new a()));
        }),
    t =
        (this && this.__decorate) ||
        function (c, v, a, e) {
            var P,
                t = arguments.length,
                w = t < 3 ? v : null === e ? (e = Object.getOwnPropertyDescriptor(v, a)) : e;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                w = Reflect.decorate(c, v, a, e);
            else
                for (var r = c.length - 1; r >= 0; r--) {
                    (P = c[r]) && (w = (t < 3 ? P(w) : t > 3 ? P(v, a, w) : P(v, a)) || w);
                }
            return t > 3 && w && Object.defineProperty(v, a, w), w;
        };
Object.defineProperty(a, "__esModule", {value: !0});
var w = c("gameThiefGameConfig"),
    r = c("gameThiefGameData"),
    n = c("gameThiefGameUtils"),
    s = c("gameThiefSelectLvItem"),
    o = cc._decorator,
    p = o.ccclass,
    d = o.property,
    g = (function (c) {
        function v() {
            var v = (null !== c && c.apply(this, arguments)) || this;
            return (v.nodeScrollView = null), (v.contentNode = null), (v.itemPrefab = null), (v._isInit = !1), v;
        }
        return (
            P(v, c),
            (v.prototype.start = function () {}),
            (v.prototype.onEnable = function () {
                this._isInit ? this.updateUI() : this.initUI();
            }),
            (v.prototype.initUI = function () {
                var c = this;
                this._isInit = !0;
                for (var v = 0; v < w.default.MAX_LV; v++) {
                    var a = cc.instantiate(this.itemPrefab);
                    this.contentNode.addChild(a), a.getComponent(s.default).updateUI(this, v + 1);
                }
                setTimeout(function () {
                    c.moveToNowPos();
                }, 300);
            }),
            (v.prototype.updateUI = function () {
                for (var c = this, v = 0; v < w.default.MAX_LV; v++) {
                    this.contentNode.children[v].getComponent(s.default).updateUI(this, v + 1);
                }
                setTimeout(function () {
                    c.moveToNowPos();
                }, 300);
            }),
            (v.prototype.moveToNowPos = function () {
                var c = this.nodeScrollView.getContentPosition(),
                    v = this.nodeScrollView.getMaxScrollOffset().y + c.y,
                    a = r.default.NOW_LV,
                    e = this.contentNode.children[a - 1],
                    P = Math.abs(e.y),
                    t = c.y + P - e.height / 2 - e.height - this.contentNode.getComponent(cc.Layout).spacingY;
                (t = (t = t <= c.y ? c.y : t) > v ? v : t), this.nodeScrollView.setContentPosition(cc.v2(c.x, t));
            }),
            (v.prototype.onClickClose = function () {
                n.default.openEffect("click"), (this.node.active = !1);
            }),
            t([d(cc.ScrollView)], v.prototype, "nodeScrollView", void 0),
            t([d(cc.Node)], v.prototype, "contentNode", void 0),
            t([d(cc.Prefab)], v.prototype, "itemPrefab", void 0),
            t([p], v)
        );
    })(cc.Component);
a.default = g;
