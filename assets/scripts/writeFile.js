var e = require;
var t = module;
var o = exports;
var _n24,
    i =
        (this && this.__extends) ||
        ((_n24 = function n(e, t) {
            return (_n24 =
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
            _n24(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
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
var a = e("FileMgr"),
    s = cc._decorator,
    c = s.ccclass,
    l = s.property,
    u = (function (e) {
        function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return (t.NodeScore = null), (t.EditBoxFileName = null), (t.PathName = ""), t;
        }
        return (
            i(t, e),
            (t.prototype.onLoad = function () {}),
            (t.prototype.start = function () {}),
            (t.prototype.openLocalFile = function () {
                a.default.getInstance().openLocalFile(null, function (e) {
                    console.log("file", e),
                        a.default.getInstance().readLocalFile(e, 1, function (e) {
                            console.log("file result", e);
                        });
                });
            }),
            (t.prototype.SaveFile = function () {
                for (var e = this.NodeScore.children, t = [], o = 0; o < e.length; o++) {
                    var n = {position: cc.v3(0, 0, 0), scoreType: "", scoreNum: 0},
                        i = e[o].getComponent("ScoreNode");
                    (n.scoreType = i.ScoreType), (n.scoreNum = i.ScoreNum), (n.position = e[o].position), t.push(n);
                }
                a.default.getInstance().saveForBrowser(JSON.stringify(t), "json/" + this.PathName + ".json");
            }),
            (t.prototype.SaveCustomData = function () {
                if (((this.PathName = this.EditBoxFileName.string), this.PathName)) {
                    for (
                        var e = this.NodeScore.getComponent(cc.PhysicsPolygonCollider), t = [], o = 0;
                        o < e.points.length;
                        o++
                    ) {
                        var n = parseInt(e.points[o].x.toFixed(2), 10),
                            i = parseInt(e.points[o].y.toFixed(2), 10),
                            r = cc.v2(n, i);
                        t.push(r);
                    }
                    a.default.getInstance().saveForBrowser(JSON.stringify(t), "json/" + this.PathName + ".json");
                } else cc.log("输入名字有错----->", this.PathName);
            }),
            r([l(cc.Node)], t.prototype, "NodeScore", void 0),
            r([l(cc.EditBox)], t.prototype, "EditBoxFileName", void 0),
            r([l(cc.String)], t.prototype, "PathName", void 0),
            r([c], t)
        );
    })(cc.Component);
o.default = u;
