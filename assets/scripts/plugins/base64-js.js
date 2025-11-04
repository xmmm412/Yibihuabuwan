var e = require;
var t = module;
var o = exports;
(o.byteLength = function (e) {
    var t = l(e),
        o = t[0],
        n = t[1];
    return (3 * (o + n)) / 4 - n;
}),
    (o.toByteArray = function (e) {
        var t,
            o,
            n = l(e),
            a = n[0],
            s = n[1],
            c = new r(u(0, a, s)),
            f = 0,
            d = s > 0 ? a - 4 : a;
        for (o = 0; o < d; o += 4) {
            (t =
                (i[e.charCodeAt(o)] << 18) |
                (i[e.charCodeAt(o + 1)] << 12) |
                (i[e.charCodeAt(o + 2)] << 6) |
                i[e.charCodeAt(o + 3)]),
                (c[f++] = (t >> 16) & 255),
                (c[f++] = (t >> 8) & 255),
                (c[f++] = 255 & t);
        }
        return (
            2 === s && ((t = (i[e.charCodeAt(o)] << 2) | (i[e.charCodeAt(o + 1)] >> 4)), (c[f++] = 255 & t)),
            1 === s &&
                ((t = (i[e.charCodeAt(o)] << 10) | (i[e.charCodeAt(o + 1)] << 4) | (i[e.charCodeAt(o + 2)] >> 2)),
                (c[f++] = (t >> 8) & 255),
                (c[f++] = 255 & t)),
            c
        );
    }),
    (o.fromByteArray = function (e) {
        for (var t, o = e.length, i = o % 3, r = [], a = 0, s = o - i; a < s; a += 16383) {
            r.push(f(e, a, a + 16383 > s ? s : a + 16383));
        }
        return (
            1 === i
                ? ((t = e[o - 1]), r.push(n[t >> 2] + n[(t << 4) & 63] + "=="))
                : 2 === i &&
                  ((t = (e[o - 2] << 8) + e[o - 1]), r.push(n[t >> 10] + n[(t >> 4) & 63] + n[(t << 2) & 63] + "=")),
            r.join("")
        );
    });
for (
    var n = [],
        i = [],
        r = "undefined" != typeof Uint8Array ? Uint8Array : Array,
        a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
        s = 0,
        c = a.length;
    s < c;
    ++s
) {
    (n[s] = a[s]), (i[a.charCodeAt(s)] = s);
}
function l(e) {
    var t = e.length;
    if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var o = e.indexOf("=");
    return -1 === o && (o = t), [o, o === t ? 0 : 4 - (o % 4)];
}
function u(e, t, o) {
    return (3 * (t + o)) / 4 - o;
}
function f(e, t, o) {
    for (var i, r, a = [], s = t; s < o; s += 3) {
        (i = ((e[s] << 16) & 16711680) + ((e[s + 1] << 8) & 65280) + (255 & e[s + 2])),
            a.push(n[((r = i) >> 18) & 63] + n[(r >> 12) & 63] + n[(r >> 6) & 63] + n[63 & r]);
    }
    return a.join("");
}
(i["-".charCodeAt(0)] = 62), (i["_".charCodeAt(0)] = 63);
