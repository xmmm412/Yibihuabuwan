var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.clearUrlParam = function () {
            window && window.history && window.history.replaceState({}, null, ".");
        }),
        (e.setUrlParam = function (e) {
            window && window.history && window.history.replaceState({}, null, "?" + e);
        }),
        (e.getUrlParam = function (e) {
            if (window && window.location) {
                var t = window.location.search.replace("?", "");
                if ("" === t) return null;
                for (var o = t.split("&"), n = 0; n < o.length; n++) {
                    var i = o[n].split("=");
                    if (decodeURIComponent(i[0]) === e) return decodeURIComponent(i[1]);
                }
                return null;
            }
        }),
        (e.copy = function (e) {
            if (!document) return !1;
            var t = document.createElement("textarea");
            (t.readOnly = !0), (t.style.opacity = "0"), (t.value = e), document.body.appendChild(t), t.select();
            var o = document.createRange();
            o.selectNodeContents(t);
            var n = getSelection();
            n.removeAllRanges(), n.addRange(o);
            var i = document.execCommand("copy");
            return t.remove(), i;
        }),
        e
    );
})();
o.default = n;
