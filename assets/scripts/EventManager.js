var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.on = function (e, t, o) {
            var n = this.events;
            n.has(e) ? n.get(e).push({callback: t, target: o}) : n.set(e, [{callback: t, target: o}]);
        }),
        (e.once = function (e, t, o) {
            var n = this.onceEvents;
            n.has(e) ? n.get(e).push({callback: t, target: o}) : n.set(e, [{callback: t, target: o}]);
        }),
        (e.off = function (e, t, o) {
            var n = this.events.get(e);
            if (n)
                for (var i = 0, r = n.length; i < r; i++) {
                    if (this.compare(n[i], t, o)) {
                        n.splice(i, 1), 0 === n.length && this.events.delete(e);
                        break;
                    }
                }
            var a = this.onceEvents.get(e);
            if (a)
                for (i = 0, r = a.length; i < r; i++) {
                    if (this.compare(a[i], t, o)) {
                        a.splice(i, 1), 0 === a.length && this.onceEvents.delete(e);
                        break;
                    }
                }
        }),
        (e.emit = function (e) {
            for (var t = [], o = 1; o < arguments.length; o++) {
                t[o - 1] = arguments[o];
            }
            var n = this.events.get(e);
            if (n)
                for (var i = 0; i < n.length; i++) {
                    var r = n[i],
                        a = r.callback,
                        s = r.target;
                    a.apply(s, t);
                }
            var c = this.onceEvents.get(e);
            if (c) {
                for (i = 0; i < c.length; i++) {
                    var l = c[i];
                    (a = l.callback), (s = l.target), a.apply(s, t);
                }
                this.onceEvents.delete(e);
            }
        }),
        (e.remove = function (e) {
            this.events.has(e) && this.events.delete(e), this.onceEvents.has(e) && this.onceEvents.delete(e);
        }),
        (e.removeAll = function () {
            this.events.clear(), this.onceEvents.clear();
        }),
        (e.compare = function (e, t, o) {
            var n = e.callback;
            return e.target === o && (n === t || n.toString() === t.toString());
        }),
        (e.events = new Map()),
        (e.onceEvents = new Map()),
        e
    );
})();
o.default = n;
