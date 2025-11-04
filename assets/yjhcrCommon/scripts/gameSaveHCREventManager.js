var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var i = (function () {
    function e() {}
    return (
        (e.on = function (e, t, o) {
            var i = this.events;
            i.has(e) ? i.get(e).push({callback: t, target: o}) : i.set(e, [{callback: t, target: o}]);
        }),
        (e.once = function (e, t, o) {
            var i = this.onceEvents;
            i.has(e) ? i.get(e).push({callback: t, target: o}) : i.set(e, [{callback: t, target: o}]);
        }),
        (e.off = function (e, t, o) {
            var i = this.events.get(e);
            if (i)
                for (var a = 0, n = i.length; a < n; a++) {
                    if (this.compare(i[a], t, o)) {
                        i.splice(a, 1), 0 === i.length && this.events.delete(e);
                        break;
                    }
                }
            var c = this.onceEvents.get(e);
            if (c)
                for (a = 0, n = c.length; a < n; a++) {
                    if (this.compare(c[a], t, o)) {
                        c.splice(a, 1), 0 === c.length && this.onceEvents.delete(e);
                        break;
                    }
                }
        }),
        (e.emit = function (e) {
            for (var t = [], o = 1; o < arguments.length; o++) {
                t[o - 1] = arguments[o];
            }
            var i = this.events.get(e);
            if (i)
                for (var a = 0; a < i.length; a++) {
                    var n = i[a],
                        c = n.callback,
                        r = n.target;
                    c.apply(r, t);
                }
            var s = this.onceEvents.get(e);
            if (s) {
                for (a = 0; a < s.length; a++) {
                    var l = s[a];
                    (c = l.callback), (r = l.target), c.apply(r, t);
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
            var i = e.callback;
            return e.target === o && (i === t || i.toString() === t.toString());
        }),
        (e.events = new Map()),
        (e.onceEvents = new Map()),
        e
    );
})();
o.default = i;
