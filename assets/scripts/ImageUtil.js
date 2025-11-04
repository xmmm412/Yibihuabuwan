var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.getPixelColor = function (e, t, o) {
            var n = document.createElement("canvas"),
                i = n.getContext("2d");
            (n.width = e.width), (n.height = e.height);
            var r = e.getHtmlElementObj();
            i.drawImage(r, 0, 0, e.width, e.height);
            var a = i.getImageData(0, 0, e.width, e.height),
                s = (o - 1) * e.width * 4 + 4 * (t - 1),
                c = a.data.slice(s, s + 4),
                l = cc.color(c[0], c[1], c[2], c[3]);
            return r.remove(), n.remove(), l;
        }),
        (e.imageToBase64 = function (e, t) {
            return new Promise(function (o) {
                var n,
                    i = null === (n = /\.png|\.jpg|\.jpeg/.exec(e)) || void 0 === n ? void 0 : n[0];
                if ([".png", ".jpg", ".jpeg"].includes(i)) {
                    var r = document.createElement("canvas"),
                        a = r.getContext("2d"),
                        s = new Image();
                    (s.src = e),
                        (s.onload = function () {
                            (r.height = s.height),
                                (r.width = s.width),
                                a.drawImage(s, 0, 0),
                                (i = ".jpg" === i ? "jpeg" : i.replace(".", ""));
                            var e = r.toDataURL("image/" + i);
                            t && t(e), o(e), s.remove(), r.remove();
                        });
                } else console.warn("Not a jpg/jpeg or png resource!"), t && t(null), o(null);
            });
        }),
        (e.base64ToTexture = function (e) {
            var t = document.createElement("img");
            t.src = e;
            var o = new cc.Texture2D();
            return o.initWithElement(t), t.remove(), o;
        }),
        (e.base64ToBlob = function (e) {
            for (
                var t = e.split(","),
                    o = /image\/\w+|;/.exec(t[0])[0],
                    n = window.atob(t[1]),
                    i = new ArrayBuffer(n.length),
                    r = new Uint8Array(i),
                    a = 0;
                a < n.length;
                a++
            ) {
                r[a] = 255 & n.charCodeAt(a);
            }
            return new Blob([r], {type: o});
        }),
        e
    );
})();
o.default = n;
