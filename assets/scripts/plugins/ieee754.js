var e = require;
var t = module;
var o = exports;
(o.read = function (e, t, o, n, i) {
    var r,
        a,
        s = 8 * i - n - 1,
        c = (1 << s) - 1,
        l = c >> 1,
        u = -7,
        f = o ? i - 1 : 0,
        d = o ? -1 : 1,
        p = e[t + f];
    for (f += d, r = p & ((1 << -u) - 1), p >>= -u, u += s; u > 0; r = 256 * r + e[t + f], f += d, u -= 8) {}
    for (a = r & ((1 << -u) - 1), r >>= -u, u += n; u > 0; a = 256 * a + e[t + f], f += d, u -= 8) {}
    if (0 === r) r = 1 - l;
    else {
        if (r === c) return a ? NaN : (1 / 0) * (p ? -1 : 1);
        (a += Math.pow(2, n)), (r -= l);
    }
    return (p ? -1 : 1) * a * Math.pow(2, r - n);
}),
    (o.write = function (e, t, o, n, i, r) {
        var a,
            s,
            c,
            l = 8 * r - i - 1,
            u = (1 << l) - 1,
            f = u >> 1,
            d = 23 === i ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
            p = n ? 0 : r - 1,
            h = n ? 1 : -1,
            _ = t < 0 || (0 === t && 1 / t < 0) ? 1 : 0;
        for (
            t = Math.abs(t),
                isNaN(t) || t === 1 / 0
                    ? ((s = isNaN(t) ? 1 : 0), (a = u))
                    : ((a = Math.floor(Math.log(t) / Math.LN2)),
                      t * (c = Math.pow(2, -a)) < 1 && (a--, (c *= 2)),
                      (t += a + f >= 1 ? d / c : d * Math.pow(2, 1 - f)) * c >= 2 && (a++, (c /= 2)),
                      a + f >= u
                          ? ((s = 0), (a = u))
                          : a + f >= 1
                          ? ((s = (t * c - 1) * Math.pow(2, i)), (a += f))
                          : ((s = t * Math.pow(2, f - 1) * Math.pow(2, i)), (a = 0)));
            i >= 8;
            e[o + p] = 255 & s, p += h, s /= 256, i -= 8
        ) {}
        for (a = (a << i) | s, l += i; l > 0; e[o + p] = 255 & a, p += h, a /= 256, l -= 8) {}
        e[o + p - h] |= 128 * _;
    });
