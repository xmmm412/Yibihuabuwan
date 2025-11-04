var e = require;
var t = module;
var o = exports;
var _n7,
    i =
        (this && this.__extends) ||
        ((_n7 = function n(e, t) {
            return (_n7 =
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
            _n7(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
Object.defineProperty(o, "__esModule", {value: !0}), (o.UICtrl = void 0);
var a = cc._decorator,
    s = a.ccclass,
    c =
        (a.property,
        (function (e) {
            function t() {
                var t = (null !== e && e.apply(this, arguments)) || this;
                return (t.view = {}), t;
            }
            return (
                i(t, e),
                (t.prototype.onLoad = function () {
                    (this.view = {}), this.loadAllObjects(this.node, "");
                }),
                (t.prototype.loadAllObjects = function (e, t) {
                    for (var o = 0; o < e.childrenCount; o++) {
                        var n = e.children[o];
                        (this.view[t + n.name] = n), this.loadAllObjects(n, t + n.name + "/");
                    }
                }),
                (t.prototype.addButtonListener = function (e, t, o) {
                    var n = this.view[e];
                    n && n.getComponent(cc.Button) && n.on("click", o, t);
                }),
                t
            );
        })(cc.Component));
o.UICtrl = c;
var l = (function (e) {
    function t() {
        var t = (null !== e && e.apply(this, arguments)) || this;
        return (t.Canvas = null), (t.uiMap = {}), t;
    }
    return (
        i(t, e),
        (t.prototype.onLoad = function () {
            this.Canvas = this.node.parent;
        }),
        r([s], t)
    );
})(cc.Component);
o.default = l;
