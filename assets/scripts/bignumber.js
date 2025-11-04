var e = require;
var t = module;

!(function (e) {
    var o,
        n = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,
        i = Math.ceil,
        r = Math.floor,
        a = "[BigNumber Error] ",
        s = a + "Number primitive has more than 15 significant digits: ",
        c = 1e14,
        l = 14,
        u = 9007199254740991,
        f = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12, 1e13],
        d = 1e7;
    function p(e) {
        var t = 0 | e;
        return e > 0 || e === t ? t : t - 1;
    }
    function h(e) {
        for (var t, o, n = 1, i = e.length, r = e[0] + ""; n < i; ) {
            for (t = e[n++] + "", o = l - t.length; o--; t = "0" + t) {}
            r += t;
        }
        for (i = r.length; 48 === r.charCodeAt(--i); ) {}
        return r.slice(0, i + 1 || 1);
    }
    function _(e, t) {
        var o,
            n,
            i = e.c,
            r = t.c,
            a = e.s,
            s = t.s,
            c = e.e,
            l = t.e;
        if (!a || !s) return null;
        if (((o = i && !i[0]), (n = r && !r[0]), o || n)) return o ? (n ? 0 : -s) : a;
        if (a != s) return a;
        if (((o = a < 0), (n = c == l), !i || !r)) return n ? 0 : !i ^ o ? 1 : -1;
        if (!n) return (c > l) ^ o ? 1 : -1;
        for (s = (c = i.length) < (l = r.length) ? c : l, a = 0; a < s; a++) {
            if (i[a] != r[a]) return (i[a] > r[a]) ^ o ? 1 : -1;
        }
        return c == l ? 0 : (c > l) ^ o ? 1 : -1;
    }
    function g(e, t, o, n) {
        if (e < t || e > o || e !== r(e))
            throw Error(
                a +
                    (n || "Argument") +
                    ("number" == typeof e
                        ? e < t || e > o
                            ? " out of range: "
                            : " not an integer: "
                        : " not a primitive number: ") +
                    String(e)
            );
    }
    function m(e) {
        var t = e.c.length - 1;
        return p(e.e / l) == t && e.c[t] % 2 != 0;
    }
    function A(e, t) {
        return (e.length > 1 ? e.charAt(0) + "." + e.slice(1) : e) + (t < 0 ? "e" : "e+") + t;
    }
    function y(e, t, o) {
        var n, i;
        if (t < 0) {
            for (i = o + "."; ++t; i += o) {}
            e = i + e;
        } else if (++t > (n = e.length)) {
            for (i = o, t -= n; --t; i += o) {}
            e += i;
        } else t < n && (e = e.slice(0, t) + "." + e.slice(t));
        return e;
    }
    ((o = (function e(t) {
        var o,
            v,
            E,
            C,
            I,
            N,
            S,
            w,
            T,
            L = (j.prototype = {constructor: j, toString: null, valueOf: null}),
            R = new j(1),
            b = 20,
            M = 4,
            O = -7,
            P = 21,
            U = -1e7,
            D = 1e7,
            k = !1,
            F = 1,
            G = 0,
            x = {
                prefix: "",
                groupSize: 3,
                secondaryGroupSize: 0,
                groupSeparator: ",",
                decimalSeparator: ".",
                fractionGroupSize: 0,
                fractionGroupSeparator: " ",
                suffix: ""
            },
            B = "0123456789abcdefghijklmnopqrstuvwxyz";
        function j(e, t) {
            var o,
                i,
                a,
                c,
                f,
                d,
                p,
                h,
                _ = this;
            if (!(_ instanceof j)) return new j(e, t);
            if (null == t) {
                if (e && !0 === e._isBigNumber)
                    return (
                        (_.s = e.s),
                        void (!e.c || e.e > D
                            ? (_.c = _.e = null)
                            : e.e < U
                            ? (_.c = [(_.e = 0)])
                            : ((_.e = e.e), (_.c = e.c.slice())))
                    );
                if ((d = "number" == typeof e) && 0 * e == 0) {
                    if (((_.s = 1 / e < 0 ? ((e = -e), -1) : 1), e === ~~e)) {
                        for (c = 0, f = e; f >= 10; f /= 10, c++) {}
                        return void (c > D ? (_.c = _.e = null) : ((_.e = c), (_.c = [e])));
                    }
                    h = String(e);
                } else {
                    if (!n.test((h = String(e)))) return E(_, h, d);
                    _.s = 45 == h.charCodeAt(0) ? ((h = h.slice(1)), -1) : 1;
                }
                (c = h.indexOf(".")) > -1 && (h = h.replace(".", "")),
                    (f = h.search(/e/i)) > 0
                        ? (c < 0 && (c = f), (c += +h.slice(f + 1)), (h = h.substring(0, f)))
                        : c < 0 && (c = h.length);
            } else {
                if ((g(t, 2, B.length, "Base"), 10 == t)) return q((_ = new j(e)), b + _.e + 1, M);
                if (((h = String(e)), (d = "number" == typeof e))) {
                    if (0 * e != 0) return E(_, h, d, t);
                    if (
                        ((_.s = 1 / e < 0 ? ((h = h.slice(1)), -1) : 1),
                        j.DEBUG && h.replace(/^0\.0*|\./, "").length > 15)
                    )
                        throw Error(s + e);
                } else _.s = 45 === h.charCodeAt(0) ? ((h = h.slice(1)), -1) : 1;
                for (o = B.slice(0, t), c = f = 0, p = h.length; f < p; f++) {
                    if (o.indexOf((i = h.charAt(f))) < 0) {
                        if ("." == i) {
                            if (f > c) {
                                c = p;
                                continue;
                            }
                        } else if (
                            !a &&
                            ((h == h.toUpperCase() && (h = h.toLowerCase())) ||
                                (h == h.toLowerCase() && (h = h.toUpperCase())))
                        ) {
                            (a = !0), (f = -1), (c = 0);
                            continue;
                        }
                        return E(_, String(e), d, t);
                    }
                }
                (d = !1), (c = (h = v(h, t, 10, _.s)).indexOf(".")) > -1 ? (h = h.replace(".", "")) : (c = h.length);
            }
            for (f = 0; 48 === h.charCodeAt(f); f++) {}
            for (p = h.length; 48 === h.charCodeAt(--p); ) {}
            if ((h = h.slice(f, ++p))) {
                if (((p -= f), d && j.DEBUG && p > 15 && (e > u || e !== r(e)))) throw Error(s + _.s * e);
                if ((c = c - f - 1) > D) _.c = _.e = null;
                else if (c < U) _.c = [(_.e = 0)];
                else {
                    if (((_.e = c), (_.c = []), (f = (c + 1) % l), c < 0 && (f += l), f < p)) {
                        for (f && _.c.push(+h.slice(0, f)), p -= l; f < p; ) {
                            _.c.push(+h.slice(f, (f += l)));
                        }
                        f = l - (h = h.slice(f)).length;
                    } else f -= p;
                    for (; f--; h += "0") {}
                    _.c.push(+h);
                }
            } else _.c = [(_.e = 0)];
        }
        function V(e, t, o, n) {
            var i, r, a, s, c;
            if ((null == o ? (o = M) : g(o, 0, 8), !e.c)) return e.toString();
            if (((i = e.c[0]), (a = e.e), null == t))
                (c = h(e.c)), (c = 1 == n || (2 == n && (a <= O || a >= P)) ? A(c, a) : y(c, a, "0"));
            else if (
                ((r = (e = q(new j(e), t, o)).e), (s = (c = h(e.c)).length), 1 == n || (2 == n && (t <= r || r <= O)))
            ) {
                for (; s < t; c += "0", s++) {}
                c = A(c, r);
            } else if (((t -= a), (c = y(c, r, "0")), r + 1 > s)) {
                if (--t > 0) for (c += "."; t--; c += "0") {}
            } else if ((t += r - s) > 0) for (r + 1 == s && (c += "."); t--; c += "0") {}
            return e.s < 0 && i ? "-" + c : c;
        }
        function H(e, t) {
            for (var o, n = 1, i = new j(e[0]); n < e.length; n++) {
                if (!(o = new j(e[n])).s) {
                    i = o;
                    break;
                }
                t.call(i, o) && (i = o);
            }
            return i;
        }
        function Y(e, t, o) {
            for (var n = 1, i = t.length; !t[--i]; t.pop()) {}
            for (i = t[0]; i >= 10; i /= 10, n++) {}
            return (
                (o = n + o * l - 1) > D ? (e.c = e.e = null) : o < U ? (e.c = [(e.e = 0)]) : ((e.e = o), (e.c = t)), e
            );
        }
        function q(e, t, o, n) {
            var a,
                s,
                u,
                d,
                p,
                h,
                _,
                g = e.c,
                m = f;
            if (g) {
                e: {
                    for (a = 1, d = g[0]; d >= 10; d /= 10, a++) {}
                    if ((s = t - a) < 0) (s += l), (u = t), (_ = ((p = g[(h = 0)]) / m[a - u - 1]) % 10 | 0);
                    else if ((h = i((s + 1) / l)) >= g.length) {
                        if (!n) break e;
                        for (; g.length <= h; g.push(0)) {}
                        (p = _ = 0), (a = 1), (u = (s %= l) - l + 1);
                    } else {
                        for (p = d = g[h], a = 1; d >= 10; d /= 10, a++) {}
                        _ = (u = (s %= l) - l + a) < 0 ? 0 : (p / m[a - u - 1]) % 10 | 0;
                    }
                    if (
                        ((n = n || t < 0 || null != g[h + 1] || (u < 0 ? p : p % m[a - u - 1])),
                        (n =
                            o < 4
                                ? (_ || n) && (0 == o || o == (e.s < 0 ? 3 : 2))
                                : _ > 5 ||
                                  (5 == _ &&
                                      (4 == o ||
                                          n ||
                                          (6 == o && (s > 0 ? (u > 0 ? p / m[a - u] : 0) : g[h - 1]) % 10 & 1) ||
                                          o == (e.s < 0 ? 8 : 7)))),
                        t < 1 || !g[0])
                    )
                        return (
                            (g.length = 0),
                            n ? ((t -= e.e + 1), (g[0] = m[(l - (t % l)) % l]), (e.e = -t || 0)) : (g[0] = e.e = 0),
                            e
                        );
                    if (
                        (0 == s
                            ? ((g.length = h), (d = 1), h--)
                            : ((g.length = h + 1), (d = m[l - s]), (g[h] = u > 0 ? r((p / m[a - u]) % m[u]) * d : 0)),
                        n)
                    )
                        for (;;) {
                            if (0 == h) {
                                for (s = 1, u = g[0]; u >= 10; u /= 10, s++) {}
                                for (u = g[0] += d, d = 1; u >= 10; u /= 10, d++) {}
                                s != d && (e.e++, g[0] == c && (g[0] = 1));
                                break;
                            }
                            if (((g[h] += d), g[h] != c)) break;
                            (g[h--] = 0), (d = 1);
                        }
                    for (s = g.length; 0 === g[--s]; g.pop()) {}
                }
                e.e > D ? (e.c = e.e = null) : e.e < U && (e.c = [(e.e = 0)]);
            }
            return e;
        }
        function K(e) {
            var t,
                o = e.e;
            return null === o
                ? e.toString()
                : ((t = h(e.c)), (t = o <= O || o >= P ? A(t, o) : y(t, o, "0")), e.s < 0 ? "-" + t : t);
        }
        return (
            (j.clone = e),
            (j.ROUND_UP = 0),
            (j.ROUND_DOWN = 1),
            (j.ROUND_CEIL = 2),
            (j.ROUND_FLOOR = 3),
            (j.ROUND_HALF_UP = 4),
            (j.ROUND_HALF_DOWN = 5),
            (j.ROUND_HALF_EVEN = 6),
            (j.ROUND_HALF_CEIL = 7),
            (j.ROUND_HALF_FLOOR = 8),
            (j.EUCLID = 9),
            (j.config = j.set =
                function (e) {
                    var t, o;
                    if (null != e) {
                        if ("object" != (typeof e === "undefined" ? "undefined" : typeof e))
                            throw Error(a + "Object expected: " + e);
                        if (
                            (e.hasOwnProperty((t = "DECIMAL_PLACES")) && (g((o = e[t]), 0, 1e9, t), (b = o)),
                            e.hasOwnProperty((t = "ROUNDING_MODE")) && (g((o = e[t]), 0, 8, t), (M = o)),
                            e.hasOwnProperty((t = "EXPONENTIAL_AT")) &&
                                ((o = e[t]) && o.pop
                                    ? (g(o[0], -1e9, 0, t), g(o[1], 0, 1e9, t), (O = o[0]), (P = o[1]))
                                    : (g(o, -1e9, 1e9, t), (O = -(P = o < 0 ? -o : o)))),
                            e.hasOwnProperty((t = "RANGE")))
                        )
                            if ((o = e[t]) && o.pop) g(o[0], -1e9, -1, t), g(o[1], 1, 1e9, t), (U = o[0]), (D = o[1]);
                            else {
                                if ((g(o, -1e9, 1e9, t), !o)) throw Error(a + t + " cannot be zero: " + o);
                                U = -(D = o < 0 ? -o : o);
                            }
                        if (e.hasOwnProperty((t = "CRYPTO"))) {
                            if ((o = e[t]) !== !!o) throw Error(a + t + " not true or false: " + o);
                            if (o) {
                                if (
                                    "undefined" == typeof crypto ||
                                    !crypto ||
                                    (!crypto.getRandomValues && !crypto.randomBytes)
                                )
                                    throw ((k = !o), Error(a + "crypto unavailable"));
                                k = o;
                            } else k = o;
                        }
                        if (
                            (e.hasOwnProperty((t = "MODULO_MODE")) && (g((o = e[t]), 0, 9, t), (F = o)),
                            e.hasOwnProperty((t = "POW_PRECISION")) && (g((o = e[t]), 0, 1e9, t), (G = o)),
                            e.hasOwnProperty((t = "FORMAT")))
                        ) {
                            if ("object" != typeof (o = e[t])) throw Error(a + t + " not an object: " + o);
                            x = o;
                        }
                        if (e.hasOwnProperty((t = "ALPHABET"))) {
                            if ("string" != typeof (o = e[t]) || /^.?$|[+\-.\s]|(.).*\1/.test(o))
                                throw Error(a + t + " invalid: " + o);
                            B = o;
                        }
                    }
                    return {
                        DECIMAL_PLACES: b,
                        ROUNDING_MODE: M,
                        EXPONENTIAL_AT: [O, P],
                        RANGE: [U, D],
                        CRYPTO: k,
                        MODULO_MODE: F,
                        POW_PRECISION: G,
                        FORMAT: x,
                        ALPHABET: B
                    };
                }),
            (j.isBigNumber = function (e) {
                if (!e || !0 !== e._isBigNumber) return !1;
                if (!j.DEBUG) return !0;
                var t,
                    o,
                    n = e.c,
                    i = e.e,
                    s = e.s;
                e: if ("[object Array]" == {}.toString.call(n)) {
                    if ((1 === s || -1 === s) && i >= -1e9 && i <= 1e9 && i === r(i)) {
                        if (0 === n[0]) {
                            if (0 === i && 1 === n.length) return !0;
                            break e;
                        }
                        if (((t = (i + 1) % l) < 1 && (t += l), String(n[0]).length == t)) {
                            for (t = 0; t < n.length; t++) {
                                if ((o = n[t]) < 0 || o >= c || o !== r(o)) break e;
                            }
                            if (0 !== o) return !0;
                        }
                    }
                } else if (null === n && null === i && (null === s || 1 === s || -1 === s)) return !0;
                throw Error(a + "Invalid BigNumber: " + e);
            }),
            (j.maximum = j.max =
                function () {
                    return H(arguments, L.lt);
                }),
            (j.minimum = j.min =
                function () {
                    return H(arguments, L.gt);
                }),
            (j.random =
                ((C =
                    (9007199254740992 * Math.random()) & 2097151
                        ? function () {
                              return r(9007199254740992 * Math.random());
                          }
                        : function () {
                              return 8388608 * ((1073741824 * Math.random()) | 0) + ((8388608 * Math.random()) | 0);
                          }),
                function (e) {
                    var t,
                        o,
                        n,
                        s,
                        c,
                        u = 0,
                        d = [],
                        p = new j(R);
                    if ((null == e ? (e = b) : g(e, 0, 1e9), (s = i(e / l)), k))
                        if (crypto.getRandomValues) {
                            for (t = crypto.getRandomValues(new Uint32Array((s *= 2))); u < s; ) {
                                (c = 131072 * t[u] + (t[u + 1] >>> 11)) >= 9e15
                                    ? ((o = crypto.getRandomValues(new Uint32Array(2))),
                                      (t[u] = o[0]),
                                      (t[u + 1] = o[1]))
                                    : (d.push(c % 1e14), (u += 2));
                            }
                            u = s / 2;
                        } else {
                            if (!crypto.randomBytes) throw ((k = !1), Error(a + "crypto unavailable"));
                            for (t = crypto.randomBytes((s *= 7)); u < s; ) {
                                (c =
                                    281474976710656 * (31 & t[u]) +
                                    1099511627776 * t[u + 1] +
                                    4294967296 * t[u + 2] +
                                    16777216 * t[u + 3] +
                                    (t[u + 4] << 16) +
                                    (t[u + 5] << 8) +
                                    t[u + 6]) >= 9e15
                                    ? crypto.randomBytes(7).copy(t, u)
                                    : (d.push(c % 1e14), (u += 7));
                            }
                            u = s / 7;
                        }
                    if (!k)
                        for (; u < s; ) {
                            (c = C()) < 9e15 && (d[u++] = c % 1e14);
                        }
                    for (
                        s = d[--u], e %= l, s && e && ((c = f[l - e]), (d[u] = r(s / c) * c));
                        0 === d[u];
                        d.pop(), u--
                    ) {}
                    if (u < 0) d = [(n = 0)];
                    else {
                        for (n = -1; 0 === d[0]; d.splice(0, 1), n -= l) {}
                        for (u = 1, c = d[0]; c >= 10; c /= 10, u++) {}
                        u < l && (n -= l - u);
                    }
                    return (p.e = n), (p.c = d), p;
                })),
            (j.sum = function () {
                for (var e = 1, t = arguments, o = new j(t[0]); e < t.length; ) {
                    o = o.plus(t[e++]);
                }
                return o;
            }),
            (v = (function () {
                function e(e, t, o, n) {
                    for (var i, r, a = [0], s = 0, c = e.length; s < c; ) {
                        for (r = a.length; r--; a[r] *= t) {}
                        for (a[0] += n.indexOf(e.charAt(s++)), i = 0; i < a.length; i++) {
                            a[i] > o - 1 &&
                                (null == a[i + 1] && (a[i + 1] = 0), (a[i + 1] += (a[i] / o) | 0), (a[i] %= o));
                        }
                    }
                    return a.reverse();
                }
                return function (t, n, i, r, a) {
                    var s,
                        c,
                        l,
                        u,
                        f,
                        d,
                        p,
                        _,
                        g = t.indexOf("."),
                        m = b,
                        A = M;
                    for (
                        g >= 0 &&
                            ((u = G),
                            (G = 0),
                            (t = t.replace(".", "")),
                            (d = (_ = new j(n)).pow(t.length - g)),
                            (G = u),
                            (_.c = e(y(h(d.c), d.e, "0"), 10, i, "0123456789")),
                            (_.e = _.c.length)),
                            l = u = (p = e(t, n, i, a ? ((s = B), "0123456789") : ((s = "0123456789"), B))).length;
                        0 == p[--u];
                        p.pop()
                    ) {}
                    if (!p[0]) return s.charAt(0);
                    if (
                        (g < 0
                            ? --l
                            : ((d.c = p), (d.e = l), (d.s = r), (p = (d = o(d, _, m, A, i)).c), (f = d.r), (l = d.e)),
                        (g = p[(c = l + m + 1)]),
                        (u = i / 2),
                        (f = f || c < 0 || null != p[c + 1]),
                        (f =
                            A < 4
                                ? (null != g || f) && (0 == A || A == (d.s < 0 ? 3 : 2))
                                : g > u ||
                                  (g == u && (4 == A || f || (6 == A && 1 & p[c - 1]) || A == (d.s < 0 ? 8 : 7)))),
                        c < 1 || !p[0])
                    )
                        t = f ? y(s.charAt(1), -m, s.charAt(0)) : s.charAt(0);
                    else {
                        if (((p.length = c), f))
                            for (--i; ++p[--c] > i; ) {
                                (p[c] = 0), c || (++l, (p = [1].concat(p)));
                            }
                        for (u = p.length; !p[--u]; ) {}
                        for (g = 0, t = ""; g <= u; t += s.charAt(p[g++])) {}
                        t = y(t, l, s.charAt(0));
                    }
                    return t;
                };
            })()),
            (o = (function () {
                function e(e, t, o) {
                    var n,
                        i,
                        r,
                        a,
                        s = 0,
                        c = e.length,
                        l = t % d,
                        u = (t / d) | 0;
                    for (e = e.slice(); c--; ) {
                        (s =
                            (((i = l * (r = e[c] % d) + ((n = u * r + (a = (e[c] / d) | 0) * l) % d) * d + s) / o) |
                                0) +
                            ((n / d) | 0) +
                            u * a),
                            (e[c] = i % o);
                    }
                    return s && (e = [s].concat(e)), e;
                }
                function t(e, t, o, n) {
                    var i, r;
                    if (o != n) r = o > n ? 1 : -1;
                    else
                        for (i = r = 0; i < o; i++) {
                            if (e[i] != t[i]) {
                                r = e[i] > t[i] ? 1 : -1;
                                break;
                            }
                        }
                    return r;
                }
                function o(e, t, o, n) {
                    for (var i = 0; o--; ) {
                        (e[o] -= i), (i = e[o] < t[o] ? 1 : 0), (e[o] = i * n + e[o] - t[o]);
                    }
                    for (; !e[0] && e.length > 1; e.splice(0, 1)) {}
                }
                return function (n, i, a, s, u) {
                    var f,
                        d,
                        h,
                        _,
                        g,
                        m,
                        A,
                        y,
                        v,
                        E,
                        C,
                        I,
                        N,
                        S,
                        w,
                        T,
                        L,
                        R = n.s == i.s ? 1 : -1,
                        b = n.c,
                        M = i.c;
                    if (!(b && b[0] && M && M[0]))
                        return new j(
                            n.s && i.s && (b ? !M || b[0] != M[0] : M) ? ((b && 0 == b[0]) || !M ? 0 * R : R / 0) : NaN
                        );
                    for (
                        v = (y = new j(R)).c = [],
                            R = a + (d = n.e - i.e) + 1,
                            u || ((u = c), (d = p(n.e / l) - p(i.e / l)), (R = (R / l) | 0)),
                            h = 0;
                        M[h] == (b[h] || 0);
                        h++
                    ) {}
                    if ((M[h] > (b[h] || 0) && d--, R < 0)) v.push(1), (_ = !0);
                    else {
                        for (
                            S = b.length,
                                T = M.length,
                                h = 0,
                                R += 2,
                                (g = r(u / (M[0] + 1))) > 1 &&
                                    ((M = e(M, g, u)), (b = e(b, g, u)), (T = M.length), (S = b.length)),
                                N = T,
                                C = (E = b.slice(0, T)).length;
                            C < T;
                            E[C++] = 0
                        ) {}
                        (L = M.slice()), (L = [0].concat(L)), (w = M[0]), M[1] >= u / 2 && w++;
                        do {
                            if (((g = 0), (f = t(M, E, T, C)) < 0)) {
                                if (((I = E[0]), T != C && (I = I * u + (E[1] || 0)), (g = r(I / w)) > 1))
                                    for (
                                        g >= u && (g = u - 1), A = (m = e(M, g, u)).length, C = E.length;
                                        1 == t(m, E, A, C);

                                    ) {
                                        g--, o(m, T < A ? L : M, A, u), (A = m.length), (f = 1);
                                    }
                                else 0 == g && (f = g = 1), (A = (m = M.slice()).length);
                                if ((A < C && (m = [0].concat(m)), o(E, m, C, u), (C = E.length), -1 == f))
                                    for (; t(M, E, T, C) < 1; ) {
                                        g++, o(E, T < C ? L : M, C, u), (C = E.length);
                                    }
                            } else 0 === f && (g++, (E = [0]));
                            (v[h++] = g), E[0] ? (E[C++] = b[N] || 0) : ((E = [b[N]]), (C = 1));
                        } while ((N++ < S || null != E[0]) && R--);
                        (_ = null != E[0]), v[0] || v.splice(0, 1);
                    }
                    if (u == c) {
                        for (h = 1, R = v[0]; R >= 10; R /= 10, h++) {}
                        q(y, a + (y.e = h + d * l - 1) + 1, s, _);
                    } else (y.e = d), (y.r = +_);
                    return y;
                };
            })()),
            (I = /^(-?)0([xbo])(?=\w[\w.]*$)/i),
            (N = /^([^.]+)\.$/),
            (S = /^\.([^.]+)$/),
            (w = /^-?(Infinity|NaN)$/),
            (T = /^\s*\+(?=[\w.])|^\s+|\s+$/g),
            (E = function E(e, t, o, n) {
                var i,
                    r = o ? t : t.replace(T, "");
                if (w.test(r)) e.s = isNaN(r) ? null : r < 0 ? -1 : 1;
                else {
                    if (
                        !o &&
                        ((r = r.replace(I, function (e, t, o) {
                            return (i = "x" == (o = o.toLowerCase()) ? 16 : "b" == o ? 2 : 8), n && n != i ? e : t;
                        })),
                        n && ((i = n), (r = r.replace(N, "$1").replace(S, "0.$1"))),
                        t != r)
                    )
                        return new j(r, i);
                    if (j.DEBUG) throw Error(a + "Not a" + (n ? " base " + n : "") + " number: " + t);
                    e.s = null;
                }
                e.c = e.e = null;
            }),
            (L.absoluteValue = L.abs =
                function () {
                    var e = new j(this);
                    return e.s < 0 && (e.s = 1), e;
                }),
            (L.comparedTo = function (e, t) {
                return _(this, new j(e, t));
            }),
            (L.decimalPlaces = L.dp =
                function (e, t) {
                    var o,
                        n,
                        i,
                        r = this;
                    if (null != e) return g(e, 0, 1e9), null == t ? (t = M) : g(t, 0, 8), q(new j(r), e + r.e + 1, t);
                    if (!(o = r.c)) return null;
                    if (((n = ((i = o.length - 1) - p(this.e / l)) * l), (i = o[i])))
                        for (; i % 10 == 0; i /= 10, n--) {}
                    return n < 0 && (n = 0), n;
                }),
            (L.dividedBy = L.div =
                function (e, t) {
                    return o(this, new j(e, t), b, M);
                }),
            (L.dividedToIntegerBy = L.idiv =
                function (e, t) {
                    return o(this, new j(e, t), 0, 1);
                }),
            (L.exponentiatedBy = L.pow =
                function (e, t) {
                    var o,
                        n,
                        s,
                        c,
                        u,
                        f,
                        d,
                        p,
                        h = this;
                    if ((e = new j(e)).c && !e.isInteger()) throw Error(a + "Exponent not an integer: " + K(e));
                    if (
                        (null != t && (t = new j(t)),
                        (u = e.e > 14),
                        !h.c || !h.c[0] || (1 == h.c[0] && !h.e && 1 == h.c.length) || !e.c || !e.c[0])
                    )
                        return (p = new j(Math.pow(+K(h), u ? 2 - m(e) : +K(e)))), t ? p.mod(t) : p;
                    if (((f = e.s < 0), t)) {
                        if (t.c ? !t.c[0] : !t.s) return new j(NaN);
                        (n = !f && h.isInteger() && t.isInteger()) && (h = h.mod(t));
                    } else {
                        if (
                            e.e > 9 &&
                            (h.e > 0 ||
                                h.e < -1 ||
                                (0 == h.e
                                    ? h.c[0] > 1 || (u && h.c[1] >= 24e7)
                                    : h.c[0] < 8e13 || (u && h.c[0] <= 9999975e7)))
                        )
                            return (c = h.s < 0 && m(e) ? -0 : 0), h.e > -1 && (c = 1 / c), new j(f ? 1 / c : c);
                        G && (c = i(G / l + 2));
                    }
                    for (
                        u ? ((o = new j(0.5)), f && (e.s = 1), (d = m(e))) : (d = (s = Math.abs(+K(e))) % 2),
                            p = new j(R);
                        ;

                    ) {
                        if (d) {
                            if (!(p = p.times(h)).c) break;
                            c ? p.c.length > c && (p.c.length = c) : n && (p = p.mod(t));
                        }
                        if (s) {
                            if (0 === (s = r(s / 2))) break;
                            d = s % 2;
                        } else if ((q((e = e.times(o)), e.e + 1, 1), e.e > 14)) d = m(e);
                        else {
                            if (0 == (s = +K(e))) break;
                            d = s % 2;
                        }
                        (h = h.times(h)), c ? h.c && h.c.length > c && (h.c.length = c) : n && (h = h.mod(t));
                    }
                    return n ? p : (f && (p = R.div(p)), t ? p.mod(t) : c ? q(p, G, M, void 0) : p);
                }),
            (L.integerValue = function (e) {
                var t = new j(this);
                return null == e ? (e = M) : g(e, 0, 8), q(t, t.e + 1, e);
            }),
            (L.isEqualTo = L.eq =
                function (e, t) {
                    return 0 === _(this, new j(e, t));
                }),
            (L.isFinite = function () {
                return !!this.c;
            }),
            (L.isGreaterThan = L.gt =
                function (e, t) {
                    return _(this, new j(e, t)) > 0;
                }),
            (L.isGreaterThanOrEqualTo = L.gte =
                function (e, t) {
                    return 1 === (t = _(this, new j(e, t))) || 0 === t;
                }),
            (L.isInteger = function () {
                return !!this.c && p(this.e / l) > this.c.length - 2;
            }),
            (L.isLessThan = L.lt =
                function (e, t) {
                    return _(this, new j(e, t)) < 0;
                }),
            (L.isLessThanOrEqualTo = L.lte =
                function (e, t) {
                    return -1 === (t = _(this, new j(e, t))) || 0 === t;
                }),
            (L.isNaN = function () {
                return !this.s;
            }),
            (L.isNegative = function () {
                return this.s < 0;
            }),
            (L.isPositive = function () {
                return this.s > 0;
            }),
            (L.isZero = function () {
                return !!this.c && 0 == this.c[0];
            }),
            (L.minus = function (e, t) {
                var o,
                    n,
                    i,
                    r,
                    a = this,
                    s = a.s;
                if (((t = (e = new j(e, t)).s), !s || !t)) return new j(NaN);
                if (s != t) return (e.s = -t), a.plus(e);
                var u = a.e / l,
                    f = e.e / l,
                    d = a.c,
                    h = e.c;
                if (!u || !f) {
                    if (!d || !h) return d ? ((e.s = -t), e) : new j(h ? a : NaN);
                    if (!d[0] || !h[0]) return h[0] ? ((e.s = -t), e) : new j(d[0] ? a : 3 == M ? -0 : 0);
                }
                if (((u = p(u)), (f = p(f)), (d = d.slice()), (s = u - f))) {
                    for ((r = s < 0) ? ((s = -s), (i = d)) : ((f = u), (i = h)), i.reverse(), t = s; t--; i.push(0)) {}
                    i.reverse();
                } else
                    for (n = (r = (s = d.length) < (t = h.length)) ? s : t, s = t = 0; t < n; t++) {
                        if (d[t] != h[t]) {
                            r = d[t] < h[t];
                            break;
                        }
                    }
                if ((r && ((i = d), (d = h), (h = i), (e.s = -e.s)), (t = (n = h.length) - (o = d.length)) > 0))
                    for (; t--; d[o++] = 0) {}
                for (t = c - 1; n > s; ) {
                    if (d[--n] < h[n]) {
                        for (o = n; o && !d[--o]; d[o] = t) {}
                        --d[o], (d[n] += c);
                    }
                    d[n] -= h[n];
                }
                for (; 0 == d[0]; d.splice(0, 1), --f) {}
                return d[0] ? Y(e, d, f) : ((e.s = 3 == M ? -1 : 1), (e.c = [(e.e = 0)]), e);
            }),
            (L.modulo = L.mod =
                function (e, t) {
                    var n,
                        i,
                        r = this;
                    return (
                        (e = new j(e, t)),
                        !r.c || !e.s || (e.c && !e.c[0])
                            ? new j(NaN)
                            : !e.c || (r.c && !r.c[0])
                            ? new j(r)
                            : (9 == F
                                  ? ((i = e.s), (e.s = 1), (n = o(r, e, 0, 3)), (e.s = i), (n.s *= i))
                                  : (n = o(r, e, 0, F)),
                              (e = r.minus(n.times(e))).c[0] || 1 != F || (e.s = r.s),
                              e)
                    );
                }),
            (L.multipliedBy = L.times =
                function (e, t) {
                    var o,
                        n,
                        i,
                        r,
                        a,
                        s,
                        u,
                        f,
                        h,
                        _,
                        g,
                        m,
                        A,
                        y,
                        v,
                        E = this,
                        C = E.c,
                        I = (e = new j(e, t)).c;
                    if (!(C && I && C[0] && I[0]))
                        return (
                            !E.s || !e.s || (C && !C[0] && !I) || (I && !I[0] && !C)
                                ? (e.c = e.e = e.s = null)
                                : ((e.s *= E.s), C && I ? ((e.c = [0]), (e.e = 0)) : (e.c = e.e = null)),
                            e
                        );
                    for (
                        n = p(E.e / l) + p(e.e / l),
                            e.s *= E.s,
                            (u = C.length) < (_ = I.length) && ((A = C), (C = I), (I = A), (i = u), (u = _), (_ = i)),
                            i = u + _,
                            A = [];
                        i--;
                        A.push(0)
                    ) {}
                    for (y = c, v = d, i = _; --i >= 0; ) {
                        for (o = 0, g = I[i] % v, m = (I[i] / v) | 0, r = i + (a = u); r > i; ) {
                            (o =
                                (((f =
                                    g * (f = C[--a] % v) +
                                    ((s = m * f + (h = (C[a] / v) | 0) * g) % v) * v +
                                    A[r] +
                                    o) /
                                    y) |
                                    0) +
                                ((s / v) | 0) +
                                m * h),
                                (A[r--] = f % y);
                        }
                        A[r] = o;
                    }
                    return o ? ++n : A.splice(0, 1), Y(e, A, n);
                }),
            (L.negated = function () {
                var e = new j(this);
                return (e.s = -e.s || null), e;
            }),
            (L.plus = function (e, t) {
                var o,
                    n = this,
                    i = n.s;
                if (((t = (e = new j(e, t)).s), !i || !t)) return new j(NaN);
                if (i != t) return (e.s = -t), n.minus(e);
                var r = n.e / l,
                    a = e.e / l,
                    s = n.c,
                    u = e.c;
                if (!r || !a) {
                    if (!s || !u) return new j(i / 0);
                    if (!s[0] || !u[0]) return u[0] ? e : new j(s[0] ? n : 0 * i);
                }
                if (((r = p(r)), (a = p(a)), (s = s.slice()), (i = r - a))) {
                    for (i > 0 ? ((a = r), (o = u)) : ((i = -i), (o = s)), o.reverse(); i--; o.push(0)) {}
                    o.reverse();
                }
                for ((i = s.length) - (t = u.length) < 0 && ((o = u), (u = s), (s = o), (t = i)), i = 0; t; ) {
                    (i = ((s[--t] = s[t] + u[t] + i) / c) | 0), (s[t] = c === s[t] ? 0 : s[t] % c);
                }
                return i && ((s = [i].concat(s)), ++a), Y(e, s, a);
            }),
            (L.precision = L.sd =
                function (e, t) {
                    var o,
                        n,
                        i,
                        r = this;
                    if (null != e && e !== !!e)
                        return g(e, 1, 1e9), null == t ? (t = M) : g(t, 0, 8), q(new j(r), e, t);
                    if (!(o = r.c)) return null;
                    if (((n = (i = o.length - 1) * l + 1), (i = o[i]))) {
                        for (; i % 10 == 0; i /= 10, n--) {}
                        for (i = o[0]; i >= 10; i /= 10, n++) {}
                    }
                    return e && r.e + 1 > n && (n = r.e + 1), n;
                }),
            (L.shiftedBy = function (e) {
                return g(e, -u, u), this.times("1e" + e);
            }),
            (L.squareRoot = L.sqrt =
                function () {
                    var e,
                        t,
                        n,
                        i,
                        r,
                        a = this,
                        s = a.c,
                        c = a.s,
                        l = a.e,
                        u = b + 4,
                        f = new j("0.5");
                    if (1 !== c || !s || !s[0]) return new j(!c || (c < 0 && (!s || s[0])) ? NaN : s ? a : 1 / 0);
                    if (
                        (0 == (c = Math.sqrt(+K(a))) || c == 1 / 0
                            ? (((t = h(s)).length + l) % 2 == 0 && (t += "0"),
                              (c = Math.sqrt(+t)),
                              (l = p((l + 1) / 2) - (l < 0 || l % 2)),
                              (n = new j(
                                  (t = c == 1 / 0 ? "5e" + l : (t = c.toExponential()).slice(0, t.indexOf("e") + 1) + l)
                              )))
                            : (n = new j(c + "")),
                        n.c[0])
                    )
                        for ((c = (l = n.e) + u) < 3 && (c = 0); ; ) {
                            if (
                                ((r = n),
                                (n = f.times(r.plus(o(a, r, u, 1)))),
                                h(r.c).slice(0, c) === (t = h(n.c)).slice(0, c))
                            ) {
                                if ((n.e < l && --c, "9999" != (t = t.slice(c - 3, c + 1)) && (i || "4999" != t))) {
                                    (+t && (+t.slice(1) || "5" != t.charAt(0))) ||
                                        (q(n, n.e + b + 2, 1), (e = !n.times(n).eq(a)));
                                    break;
                                }
                                if (!i && (q(r, r.e + b + 2, 0), r.times(r).eq(a))) {
                                    n = r;
                                    break;
                                }
                                (u += 4), (c += 4), (i = 1);
                            }
                        }
                    return q(n, n.e + b + 1, M, e);
                }),
            (L.toExponential = function (e, t) {
                return null != e && (g(e, 0, 1e9), e++), V(this, e, t, 1);
            }),
            (L.toFixed = function (e, t) {
                return null != e && (g(e, 0, 1e9), (e = e + this.e + 1)), V(this, e, t);
            }),
            (L.toFormat = function (e, t, o) {
                var n,
                    i = this;
                if (null == o)
                    null != e && t && "object" == (typeof t === "undefined" ? "undefined" : typeof t)
                        ? ((o = t), (t = null))
                        : e && "object" == (typeof e === "undefined" ? "undefined" : typeof e)
                        ? ((o = e), (e = t = null))
                        : (o = x);
                else if ("object" != (typeof o === "undefined" ? "undefined" : typeof o))
                    throw Error(a + "Argument not an object: " + o);
                if (((n = i.toFixed(e, t)), i.c)) {
                    var r,
                        s = n.split("."),
                        c = +o.groupSize,
                        l = +o.secondaryGroupSize,
                        u = o.groupSeparator || "",
                        f = s[0],
                        d = s[1],
                        p = i.s < 0,
                        h = p ? f.slice(1) : f,
                        _ = h.length;
                    if ((l && ((r = c), (c = l), (l = r), (_ -= r)), c > 0 && _ > 0)) {
                        for (r = _ % c || c, f = h.substr(0, r); r < _; r += c) {
                            f += u + h.substr(r, c);
                        }
                        l > 0 && (f += u + h.slice(r)), p && (f = "-" + f);
                    }
                    n = d
                        ? f +
                          (o.decimalSeparator || "") +
                          ((l = +o.fractionGroupSize)
                              ? d.replace(new RegExp("\\d{" + l + "}\\B", "g"), "$&" + (o.fractionGroupSeparator || ""))
                              : d)
                        : f;
                }
                return (o.prefix || "") + n + (o.suffix || "");
            }),
            (L.toFraction = function (e) {
                var t,
                    n,
                    i,
                    r,
                    s,
                    c,
                    u,
                    d,
                    p,
                    _,
                    g,
                    m,
                    A = this,
                    y = A.c;
                if (null != e && ((!(u = new j(e)).isInteger() && (u.c || 1 !== u.s)) || u.lt(R)))
                    throw Error(a + "Argument " + (u.isInteger() ? "out of range: " : "not an integer: ") + K(u));
                if (!y) return new j(A);
                for (
                    t = new j(R),
                        p = n = new j(R),
                        i = d = new j(R),
                        m = h(y),
                        s = t.e = m.length - A.e - 1,
                        t.c[0] = f[(c = s % l) < 0 ? l + c : c],
                        e = !e || u.comparedTo(t) > 0 ? (s > 0 ? t : p) : u,
                        c = D,
                        D = 1 / 0,
                        u = new j(m),
                        d.c[0] = 0;
                    (_ = o(u, t, 0, 1)), 1 != (r = n.plus(_.times(i))).comparedTo(e);

                ) {
                    (n = i), (i = r), (p = d.plus(_.times((r = p)))), (d = r), (t = u.minus(_.times((r = t)))), (u = r);
                }
                return (
                    (r = o(e.minus(n), i, 0, 1)),
                    (d = d.plus(r.times(p))),
                    (n = n.plus(r.times(i))),
                    (d.s = p.s = A.s),
                    (g =
                        o(p, i, (s *= 2), M)
                            .minus(A)
                            .abs()
                            .comparedTo(o(d, n, s, M).minus(A).abs()) < 1
                            ? [p, i]
                            : [d, n]),
                    (D = c),
                    g
                );
            }),
            (L.toNumber = function () {
                return +K(this);
            }),
            (L.toPrecision = function (e, t) {
                return null != e && g(e, 1, 1e9), V(this, e, t, 2);
            }),
            (L.toString = function (e) {
                var t,
                    o = this,
                    n = o.s,
                    i = o.e;
                return (
                    null === i
                        ? n
                            ? ((t = "Infinity"), n < 0 && (t = "-" + t))
                            : (t = "NaN")
                        : (null == e
                              ? (t = i <= O || i >= P ? A(h(o.c), i) : y(h(o.c), i, "0"))
                              : 10 === e
                              ? (t = y(h((o = q(new j(o), b + i + 1, M)).c), o.e, "0"))
                              : (g(e, 2, B.length, "Base"), (t = v(y(h(o.c), i, "0"), 10, e, n, !0))),
                          n < 0 && o.c[0] && (t = "-" + t)),
                    t
                );
            }),
            (L.valueOf = L.toJSON =
                function () {
                    return K(this);
                }),
            (L._isBigNumber = !0),
            null != t && j.set(t),
            j
        );
    })()).default = o.BigNumber =
        o),
        "function" == typeof define && define.amd
            ? define(function () {
                  return o;
              })
            : void 0 !== t && t.exports
            ? (t.exports = o)
            : (e || (e = "undefined" != typeof self && self ? self : window), (e.BigNumber = o)),
        (window.BigNumber = o);
})(void 0);
