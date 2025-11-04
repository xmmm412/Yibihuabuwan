var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        Object.defineProperty(e, "history", {
            get: function get() {
                return this._history;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "param", {
            get: function get() {
                return this._param;
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e, "curScene", {
            get: function get() {
                return this._curScene;
            },
            enumerable: !1,
            configurable: !0
        }),
        (e.setHome = function (e) {
            this._history = [e];
        }),
        (e.goHome = function (e) {
            var t = this;
            this._param = null;
            var o = this._history[0];
            cc.director.loadScene(o, function () {
                (t._history = [o]), (t._curScene = o), (t._param = e);
            });
        }),
        (e.go = function (e, t) {
            var o = this;
            (this._param = null),
                cc.director.loadScene(e, function () {
                    o._history.push(e), (o._curScene = e), (o._param = t);
                });
        }),
        (e.back = function (e) {
            var t = this;
            if (this._history.length > 1) {
                this._param = null;
                var o = this._history[this._history.length - 2];
                cc.director.loadScene(o, function () {
                    t._history.pop(), (t._curScene = o), (t._param = e);
                });
            }
        }),
        (e._history = []),
        (e._param = null),
        (e._curScene = null),
        e
    );
})();
o.default = n;
