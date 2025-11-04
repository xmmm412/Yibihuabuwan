var e = require;
var t = module;
var o = exports;
(function (t) {
    var n = e("base64-js"),
        i = e("ieee754"),
        r = e("isarray");
    function a() {
        return c.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
    }
    function s(e, t) {
        if (a() < t) throw new RangeError("Invalid typed array length");
        return (
            c.TYPED_ARRAY_SUPPORT
                ? ((e = new Uint8Array(t)).__proto__ = c.prototype)
                : (null === e && (e = new c(t)), (e.length = t)),
            e
        );
    }
    function c(e, t, o) {
        if (!(c.TYPED_ARRAY_SUPPORT || this instanceof c)) return new c(e, t, o);
        if ("number" == typeof e) {
            if ("string" == typeof t)
                throw new Error("If encoding is specified then the first argument must be a string");
            return d(this, e);
        }
        return l(this, e, t, o);
    }
    function l(e, t, o, n) {
        if ("number" == typeof t) throw new TypeError('"value" argument must not be a number');
        return "undefined" != typeof ArrayBuffer && t instanceof ArrayBuffer
            ? _(e, t, o, n)
            : "string" == typeof t
            ? p(e, t, o)
            : g(e, t);
    }
    function u(e) {
        if ("number" != typeof e) throw new TypeError('"size" argument must be a number');
        if (e < 0) throw new RangeError('"size" argument must not be negative');
    }
    function f(e, t, o, n) {
        return (
            u(t),
            t <= 0 ? s(e, t) : void 0 !== o ? ("string" == typeof n ? s(e, t).fill(o, n) : s(e, t).fill(o)) : s(e, t)
        );
    }
    function d(e, t) {
        if ((u(t), (e = s(e, t < 0 ? 0 : 0 | m(t))), !c.TYPED_ARRAY_SUPPORT))
            for (var o = 0; o < t; ++o) {
                e[o] = 0;
            }
        return e;
    }
    function p(e, t, o) {
        if ((("string" == typeof o && "" !== o) || (o = "utf8"), !c.isEncoding(o)))
            throw new TypeError('"encoding" must be a valid string encoding');
        var n = 0 | A(t, o),
            i = (e = s(e, n)).write(t, o);
        return i !== n && (e = e.slice(0, i)), e;
    }
    function h(e, t) {
        var o = t.length < 0 ? 0 : 0 | m(t.length);
        e = s(e, o);
        for (var n = 0; n < o; n += 1) {
            e[n] = 255 & t[n];
        }
        return e;
    }
    function _(e, t, o, n) {
        if ((t.byteLength, o < 0 || t.byteLength < o)) throw new RangeError("'offset' is out of bounds");
        if (t.byteLength < o + (n || 0)) throw new RangeError("'length' is out of bounds");
        return (
            (t =
                void 0 === o && void 0 === n
                    ? new Uint8Array(t)
                    : void 0 === n
                    ? new Uint8Array(t, o)
                    : new Uint8Array(t, o, n)),
            c.TYPED_ARRAY_SUPPORT ? ((e = t).__proto__ = c.prototype) : (e = h(e, t)),
            e
        );
    }
    function g(e, t) {
        if (c.isBuffer(t)) {
            var o = 0 | m(t.length);
            return 0 === (e = s(e, o)).length ? e : (t.copy(e, 0, 0, o), e);
        }
        if (t) {
            if (("undefined" != typeof ArrayBuffer && t.buffer instanceof ArrayBuffer) || "length" in t)
                return "number" != typeof t.length || (n = t.length) != n ? s(e, 0) : h(e, t);
            if ("Buffer" === t.type && r(t.data)) return h(e, t.data);
        }
        var n;
        throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
    }
    function m(e) {
        if (e >= a())
            throw new RangeError(
                "Attempt to allocate Buffer larger than maximum size: 0x" + a().toString(16) + " bytes"
            );
        return 0 | e;
    }
    function A(e, t) {
        if (c.isBuffer(e)) return e.length;
        if (
            "undefined" != typeof ArrayBuffer &&
            "function" == typeof ArrayBuffer.isView &&
            (ArrayBuffer.isView(e) || e instanceof ArrayBuffer)
        )
            return e.byteLength;
        "string" != typeof e && (e = "" + e);
        var o = e.length;
        if (0 === o) return 0;
        for (var n = !1; ; ) {
            switch (t) {
                case "ascii":
                case "latin1":
                case "binary":
                    return o;
                case "utf8":
                case "utf-8":
                case void 0:
                    return W(e).length;
                case "ucs2":
                case "ucs-2":
                case "utf16le":
                case "utf-16le":
                    return 2 * o;
                case "hex":
                    return o >>> 1;
                case "base64":
                    return Q(e).length;
                default:
                    if (n) return W(e).length;
                    (t = ("" + t).toLowerCase()), (n = !0);
            }
        }
    }
    function y(e, t, o) {
        var n = !1;
        if (((void 0 === t || t < 0) && (t = 0), t > this.length)) return "";
        if (((void 0 === o || o > this.length) && (o = this.length), o <= 0)) return "";
        if ((o >>>= 0) <= (t >>>= 0)) return "";
        for (e || (e = "utf8"); ; ) {
            switch (e) {
                case "hex":
                    return D(this, t, o);
                case "utf8":
                case "utf-8":
                    return b(this, t, o);
                case "ascii":
                    return P(this, t, o);
                case "latin1":
                case "binary":
                    return U(this, t, o);
                case "base64":
                    return R(this, t, o);
                case "ucs2":
                case "ucs-2":
                case "utf16le":
                case "utf-16le":
                    return k(this, t, o);
                default:
                    if (n) throw new TypeError("Unknown encoding: " + e);
                    (e = (e + "").toLowerCase()), (n = !0);
            }
        }
    }
    function v(e, t, o) {
        var n = e[t];
        (e[t] = e[o]), (e[o] = n);
    }
    function E(e, t, o, n, i) {
        if (0 === e.length) return -1;
        if (
            ("string" == typeof o
                ? ((n = o), (o = 0))
                : o > 2147483647
                ? (o = 2147483647)
                : o < -2147483648 && (o = -2147483648),
            (o = +o),
            isNaN(o) && (o = i ? 0 : e.length - 1),
            o < 0 && (o = e.length + o),
            o >= e.length)
        ) {
            if (i) return -1;
            o = e.length - 1;
        } else if (o < 0) {
            if (!i) return -1;
            o = 0;
        }
        if (("string" == typeof t && (t = c.from(t, n)), c.isBuffer(t))) return 0 === t.length ? -1 : C(e, t, o, n, i);
        if ("number" == typeof t)
            return (
                (t &= 255),
                c.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf
                    ? i
                        ? Uint8Array.prototype.indexOf.call(e, t, o)
                        : Uint8Array.prototype.lastIndexOf.call(e, t, o)
                    : C(e, [t], o, n, i)
            );
        throw new TypeError("val must be string, number or Buffer");
    }
    function C(e, t, o, n, i) {
        var r,
            a = 1,
            s = e.length,
            c = t.length;
        if (
            void 0 !== n &&
            ("ucs2" === (n = String(n).toLowerCase()) || "ucs-2" === n || "utf16le" === n || "utf-16le" === n)
        ) {
            if (e.length < 2 || t.length < 2) return -1;
            (a = 2), (s /= 2), (c /= 2), (o /= 2);
        }
        function l(e, t) {
            return 1 === a ? e[t] : e.readUInt16BE(t * a);
        }
        if (i) {
            var u = -1;
            for (r = o; r < s; r++) {
                if (l(e, r) === l(t, -1 === u ? 0 : r - u)) {
                    if ((-1 === u && (u = r), r - u + 1 === c)) return u * a;
                } else -1 !== u && (r -= r - u), (u = -1);
            }
        } else
            for (o + c > s && (o = s - c), r = o; r >= 0; r--) {
                for (var f = !0, d = 0; d < c; d++) {
                    if (l(e, r + d) !== l(t, d)) {
                        f = !1;
                        break;
                    }
                }
                if (f) return r;
            }
        return -1;
    }
    function I(e, t, o, n) {
        o = Number(o) || 0;
        var i = e.length - o;
        n ? (n = Number(n)) > i && (n = i) : (n = i);
        var r = t.length;
        if (r % 2 != 0) throw new TypeError("Invalid hex string");
        n > r / 2 && (n = r / 2);
        for (var a = 0; a < n; ++a) {
            var s = parseInt(t.substr(2 * a, 2), 16);
            if (isNaN(s)) return a;
            e[o + a] = s;
        }
        return a;
    }
    function N(e, t, o, n) {
        return z(W(t, e.length - o), e, o, n);
    }
    function S(e, t, o, n) {
        return z(J(t), e, o, n);
    }
    function w(e, t, o, n) {
        return S(e, t, o, n);
    }
    function T(e, t, o, n) {
        return z(Q(t), e, o, n);
    }
    function L(e, t, o, n) {
        return z(X(t, e.length - o), e, o, n);
    }
    function R(e, t, o) {
        return 0 === t && o === e.length ? n.fromByteArray(e) : n.fromByteArray(e.slice(t, o));
    }
    function b(e, t, o) {
        o = Math.min(e.length, o);
        for (var n = [], i = t; i < o; ) {
            var r,
                a,
                s,
                c,
                l = e[i],
                u = null,
                f = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
            if (i + f <= o)
                switch (f) {
                    case 1:
                        l < 128 && (u = l);
                        break;
                    case 2:
                        128 == (192 & (r = e[i + 1])) && (c = ((31 & l) << 6) | (63 & r)) > 127 && (u = c);
                        break;
                    case 3:
                        (r = e[i + 1]),
                            (a = e[i + 2]),
                            128 == (192 & r) &&
                                128 == (192 & a) &&
                                (c = ((15 & l) << 12) | ((63 & r) << 6) | (63 & a)) > 2047 &&
                                (c < 55296 || c > 57343) &&
                                (u = c);
                        break;
                    case 4:
                        (r = e[i + 1]),
                            (a = e[i + 2]),
                            (s = e[i + 3]),
                            128 == (192 & r) &&
                                128 == (192 & a) &&
                                128 == (192 & s) &&
                                (c = ((15 & l) << 18) | ((63 & r) << 12) | ((63 & a) << 6) | (63 & s)) > 65535 &&
                                c < 1114112 &&
                                (u = c);
                }
            null === u
                ? ((u = 65533), (f = 1))
                : u > 65535 && ((u -= 65536), n.push(((u >>> 10) & 1023) | 55296), (u = 56320 | (1023 & u))),
                n.push(u),
                (i += f);
        }
        return O(n);
    }
    (o.Buffer = c),
        (o.SlowBuffer = function (e) {
            return +e != e && (e = 0), c.alloc(+e);
        }),
        (o.INSPECT_MAX_BYTES = 50),
        (c.TYPED_ARRAY_SUPPORT =
            void 0 !== t.TYPED_ARRAY_SUPPORT
                ? t.TYPED_ARRAY_SUPPORT
                : (function () {
                      try {
                          var e = new Uint8Array(1);
                          return (
                              (e.__proto__ = {
                                  __proto__: Uint8Array.prototype,
                                  foo: function foo() {
                                      return 42;
                                  }
                              }),
                              42 === e.foo() && "function" == typeof e.subarray && 0 === e.subarray(1, 1).byteLength
                          );
                      } catch (t) {
                          return !1;
                      }
                  })()),
        (o.kMaxLength = a()),
        (c.poolSize = 8192),
        (c._augment = function (e) {
            return (e.__proto__ = c.prototype), e;
        }),
        (c.from = function (e, t, o) {
            return l(null, e, t, o);
        }),
        c.TYPED_ARRAY_SUPPORT &&
            ((c.prototype.__proto__ = Uint8Array.prototype),
            (c.__proto__ = Uint8Array),
            "undefined" != typeof Symbol &&
                Symbol.species &&
                c[Symbol.species] === c &&
                Object.defineProperty(c, Symbol.species, {value: null, configurable: !0})),
        (c.alloc = function (e, t, o) {
            return f(null, e, t, o);
        }),
        (c.allocUnsafe = function (e) {
            return d(null, e);
        }),
        (c.allocUnsafeSlow = function (e) {
            return d(null, e);
        }),
        (c.isBuffer = function (e) {
            return !(null == e || !e._isBuffer);
        }),
        (c.compare = function (e, t) {
            if (!c.isBuffer(e) || !c.isBuffer(t)) throw new TypeError("Arguments must be Buffers");
            if (e === t) return 0;
            for (var o = e.length, n = t.length, i = 0, r = Math.min(o, n); i < r; ++i) {
                if (e[i] !== t[i]) {
                    (o = e[i]), (n = t[i]);
                    break;
                }
            }
            return o < n ? -1 : n < o ? 1 : 0;
        }),
        (c.isEncoding = function (e) {
            switch (String(e).toLowerCase()) {
                case "hex":
                case "utf8":
                case "utf-8":
                case "ascii":
                case "latin1":
                case "binary":
                case "base64":
                case "ucs2":
                case "ucs-2":
                case "utf16le":
                case "utf-16le":
                    return !0;
                default:
                    return !1;
            }
        }),
        (c.concat = function (e, t) {
            if (!r(e)) throw new TypeError('"list" argument must be an Array of Buffers');
            if (0 === e.length) return c.alloc(0);
            var o;
            if (void 0 === t)
                for (t = 0, o = 0; o < e.length; ++o) {
                    t += e[o].length;
                }
            var n = c.allocUnsafe(t),
                i = 0;
            for (o = 0; o < e.length; ++o) {
                var a = e[o];
                if (!c.isBuffer(a)) throw new TypeError('"list" argument must be an Array of Buffers');
                a.copy(n, i), (i += a.length);
            }
            return n;
        }),
        (c.byteLength = A),
        (c.prototype._isBuffer = !0),
        (c.prototype.swap16 = function () {
            var e = this.length;
            if (e % 2 != 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
            for (var t = 0; t < e; t += 2) {
                v(this, t, t + 1);
            }
            return this;
        }),
        (c.prototype.swap32 = function () {
            var e = this.length;
            if (e % 4 != 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
            for (var t = 0; t < e; t += 4) {
                v(this, t, t + 3), v(this, t + 1, t + 2);
            }
            return this;
        }),
        (c.prototype.swap64 = function () {
            var e = this.length;
            if (e % 8 != 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
            for (var t = 0; t < e; t += 8) {
                v(this, t, t + 7), v(this, t + 1, t + 6), v(this, t + 2, t + 5), v(this, t + 3, t + 4);
            }
            return this;
        }),
        (c.prototype.toString = function () {
            var e = 0 | this.length;
            return 0 === e ? "" : 0 === arguments.length ? b(this, 0, e) : y.apply(this, arguments);
        }),
        (c.prototype.equals = function (e) {
            if (!c.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
            return this === e || 0 === c.compare(this, e);
        }),
        (c.prototype.inspect = function () {
            var e = "",
                t = o.INSPECT_MAX_BYTES;
            return (
                this.length > 0 &&
                    ((e = this.toString("hex", 0, t).match(/.{2}/g).join(" ")), this.length > t && (e += " ... ")),
                "<Buffer " + e + ">"
            );
        }),
        (c.prototype.compare = function (e, t, o, n, i) {
            if (!c.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
            if (
                (void 0 === t && (t = 0),
                void 0 === o && (o = e ? e.length : 0),
                void 0 === n && (n = 0),
                void 0 === i && (i = this.length),
                t < 0 || o > e.length || n < 0 || i > this.length)
            )
                throw new RangeError("out of range index");
            if (n >= i && t >= o) return 0;
            if (n >= i) return -1;
            if (t >= o) return 1;
            if (this === e) return 0;
            for (
                var r = (i >>>= 0) - (n >>>= 0),
                    a = (o >>>= 0) - (t >>>= 0),
                    s = Math.min(r, a),
                    l = this.slice(n, i),
                    u = e.slice(t, o),
                    f = 0;
                f < s;
                ++f
            ) {
                if (l[f] !== u[f]) {
                    (r = l[f]), (a = u[f]);
                    break;
                }
            }
            return r < a ? -1 : a < r ? 1 : 0;
        }),
        (c.prototype.includes = function (e, t, o) {
            return -1 !== this.indexOf(e, t, o);
        }),
        (c.prototype.indexOf = function (e, t, o) {
            return E(this, e, t, o, !0);
        }),
        (c.prototype.lastIndexOf = function (e, t, o) {
            return E(this, e, t, o, !1);
        }),
        (c.prototype.write = function (e, t, o, n) {
            if (void 0 === t) (n = "utf8"), (o = this.length), (t = 0);
            else if (void 0 === o && "string" == typeof t) (n = t), (o = this.length), (t = 0);
            else {
                if (!isFinite(t))
                    throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
                (t |= 0), isFinite(o) ? ((o |= 0), void 0 === n && (n = "utf8")) : ((n = o), (o = void 0));
            }
            var i = this.length - t;
            if (((void 0 === o || o > i) && (o = i), (e.length > 0 && (o < 0 || t < 0)) || t > this.length))
                throw new RangeError("Attempt to write outside buffer bounds");
            n || (n = "utf8");
            for (var r = !1; ; ) {
                switch (n) {
                    case "hex":
                        return I(this, e, t, o);
                    case "utf8":
                    case "utf-8":
                        return N(this, e, t, o);
                    case "ascii":
                        return S(this, e, t, o);
                    case "latin1":
                    case "binary":
                        return w(this, e, t, o);
                    case "base64":
                        return T(this, e, t, o);
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                        return L(this, e, t, o);
                    default:
                        if (r) throw new TypeError("Unknown encoding: " + n);
                        (n = ("" + n).toLowerCase()), (r = !0);
                }
            }
        }),
        (c.prototype.toJSON = function () {
            return {type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0)};
        });
    var M = 4096;
    function O(e) {
        var t = e.length;
        if (t <= M) return String.fromCharCode.apply(String, e);
        for (var o = "", n = 0; n < t; ) {
            o += String.fromCharCode.apply(String, e.slice(n, (n += M)));
        }
        return o;
    }
    function P(e, t, o) {
        var n = "";
        o = Math.min(e.length, o);
        for (var i = t; i < o; ++i) {
            n += String.fromCharCode(127 & e[i]);
        }
        return n;
    }
    function U(e, t, o) {
        var n = "";
        o = Math.min(e.length, o);
        for (var i = t; i < o; ++i) {
            n += String.fromCharCode(e[i]);
        }
        return n;
    }
    function D(e, t, o) {
        var n,
            i = e.length;
        (!t || t < 0) && (t = 0), (!o || o < 0 || o > i) && (o = i);
        for (var r = "", a = t; a < o; ++a) {
            r += (n = e[a]) < 16 ? "0" + n.toString(16) : n.toString(16);
        }
        return r;
    }
    function k(e, t, o) {
        for (var n = e.slice(t, o), i = "", r = 0; r < n.length; r += 2) {
            i += String.fromCharCode(n[r] + 256 * n[r + 1]);
        }
        return i;
    }
    function F(e, t, o) {
        if (e % 1 != 0 || e < 0) throw new RangeError("offset is not uint");
        if (e + t > o) throw new RangeError("Trying to access beyond buffer length");
    }
    function G(e, t, o, n, i, r) {
        if (!c.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (t > i || t < r) throw new RangeError('"value" argument is out of bounds');
        if (o + n > e.length) throw new RangeError("Index out of range");
    }
    function x(e, t, o, n) {
        t < 0 && (t = 65535 + t + 1);
        for (var i = 0, r = Math.min(e.length - o, 2); i < r; ++i) {
            e[o + i] = (t & (255 << (8 * (n ? i : 1 - i)))) >>> (8 * (n ? i : 1 - i));
        }
    }
    function B(e, t, o, n) {
        t < 0 && (t = 4294967295 + t + 1);
        for (var i = 0, r = Math.min(e.length - o, 4); i < r; ++i) {
            e[o + i] = (t >>> (8 * (n ? i : 3 - i))) & 255;
        }
    }
    function j(e, t, o, n) {
        if (o + n > e.length) throw new RangeError("Index out of range");
        if (o < 0) throw new RangeError("Index out of range");
    }
    function V(e, t, o, n, r) {
        return r || j(e, 0, o, 4), i.write(e, t, o, n, 23, 4), o + 4;
    }
    function H(e, t, o, n, r) {
        return r || j(e, 0, o, 8), i.write(e, t, o, n, 52, 8), o + 8;
    }
    (c.prototype.slice = function (e, t) {
        var o,
            n = this.length;
        if (
            ((e = ~~e) < 0 ? (e += n) < 0 && (e = 0) : e > n && (e = n),
            (t = void 0 === t ? n : ~~t) < 0 ? (t += n) < 0 && (t = 0) : t > n && (t = n),
            t < e && (t = e),
            c.TYPED_ARRAY_SUPPORT)
        )
            (o = this.subarray(e, t)).__proto__ = c.prototype;
        else {
            var i = t - e;
            o = new c(i, void 0);
            for (var r = 0; r < i; ++r) {
                o[r] = this[r + e];
            }
        }
        return o;
    }),
        (c.prototype.readUIntLE = function (e, t, o) {
            (e |= 0), (t |= 0), o || F(e, t, this.length);
            for (var n = this[e], i = 1, r = 0; ++r < t && (i *= 256); ) {
                n += this[e + r] * i;
            }
            return n;
        }),
        (c.prototype.readUIntBE = function (e, t, o) {
            (e |= 0), (t |= 0), o || F(e, t, this.length);
            for (var n = this[e + --t], i = 1; t > 0 && (i *= 256); ) {
                n += this[e + --t] * i;
            }
            return n;
        }),
        (c.prototype.readUInt8 = function (e, t) {
            return t || F(e, 1, this.length), this[e];
        }),
        (c.prototype.readUInt16LE = function (e, t) {
            return t || F(e, 2, this.length), this[e] | (this[e + 1] << 8);
        }),
        (c.prototype.readUInt16BE = function (e, t) {
            return t || F(e, 2, this.length), (this[e] << 8) | this[e + 1];
        }),
        (c.prototype.readUInt32LE = function (e, t) {
            return (
                t || F(e, 4, this.length), (this[e] | (this[e + 1] << 8) | (this[e + 2] << 16)) + 16777216 * this[e + 3]
            );
        }),
        (c.prototype.readUInt32BE = function (e, t) {
            return (
                t || F(e, 4, this.length), 16777216 * this[e] + ((this[e + 1] << 16) | (this[e + 2] << 8) | this[e + 3])
            );
        }),
        (c.prototype.readIntLE = function (e, t, o) {
            (e |= 0), (t |= 0), o || F(e, t, this.length);
            for (var n = this[e], i = 1, r = 0; ++r < t && (i *= 256); ) {
                n += this[e + r] * i;
            }
            return n >= (i *= 128) && (n -= Math.pow(2, 8 * t)), n;
        }),
        (c.prototype.readIntBE = function (e, t, o) {
            (e |= 0), (t |= 0), o || F(e, t, this.length);
            for (var n = t, i = 1, r = this[e + --n]; n > 0 && (i *= 256); ) {
                r += this[e + --n] * i;
            }
            return r >= (i *= 128) && (r -= Math.pow(2, 8 * t)), r;
        }),
        (c.prototype.readInt8 = function (e, t) {
            return t || F(e, 1, this.length), 128 & this[e] ? -1 * (255 - this[e] + 1) : this[e];
        }),
        (c.prototype.readInt16LE = function (e, t) {
            t || F(e, 2, this.length);
            var o = this[e] | (this[e + 1] << 8);
            return 32768 & o ? 4294901760 | o : o;
        }),
        (c.prototype.readInt16BE = function (e, t) {
            t || F(e, 2, this.length);
            var o = this[e + 1] | (this[e] << 8);
            return 32768 & o ? 4294901760 | o : o;
        }),
        (c.prototype.readInt32LE = function (e, t) {
            return t || F(e, 4, this.length), this[e] | (this[e + 1] << 8) | (this[e + 2] << 16) | (this[e + 3] << 24);
        }),
        (c.prototype.readInt32BE = function (e, t) {
            return t || F(e, 4, this.length), (this[e] << 24) | (this[e + 1] << 16) | (this[e + 2] << 8) | this[e + 3];
        }),
        (c.prototype.readFloatLE = function (e, t) {
            return t || F(e, 4, this.length), i.read(this, e, !0, 23, 4);
        }),
        (c.prototype.readFloatBE = function (e, t) {
            return t || F(e, 4, this.length), i.read(this, e, !1, 23, 4);
        }),
        (c.prototype.readDoubleLE = function (e, t) {
            return t || F(e, 8, this.length), i.read(this, e, !0, 52, 8);
        }),
        (c.prototype.readDoubleBE = function (e, t) {
            return t || F(e, 8, this.length), i.read(this, e, !1, 52, 8);
        }),
        (c.prototype.writeUIntLE = function (e, t, o, n) {
            (e = +e), (t |= 0), (o |= 0), n || G(this, e, t, o, Math.pow(2, 8 * o) - 1, 0);
            var i = 1,
                r = 0;
            for (this[t] = 255 & e; ++r < o && (i *= 256); ) {
                this[t + r] = (e / i) & 255;
            }
            return t + o;
        }),
        (c.prototype.writeUIntBE = function (e, t, o, n) {
            (e = +e), (t |= 0), (o |= 0), n || G(this, e, t, o, Math.pow(2, 8 * o) - 1, 0);
            var i = o - 1,
                r = 1;
            for (this[t + i] = 255 & e; --i >= 0 && (r *= 256); ) {
                this[t + i] = (e / r) & 255;
            }
            return t + o;
        }),
        (c.prototype.writeUInt8 = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 1, 255, 0),
                c.TYPED_ARRAY_SUPPORT || (e = Math.floor(e)),
                (this[t] = 255 & e),
                t + 1
            );
        }),
        (c.prototype.writeUInt16LE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 2, 65535, 0),
                c.TYPED_ARRAY_SUPPORT ? ((this[t] = 255 & e), (this[t + 1] = e >>> 8)) : x(this, e, t, !0),
                t + 2
            );
        }),
        (c.prototype.writeUInt16BE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 2, 65535, 0),
                c.TYPED_ARRAY_SUPPORT ? ((this[t] = e >>> 8), (this[t + 1] = 255 & e)) : x(this, e, t, !1),
                t + 2
            );
        }),
        (c.prototype.writeUInt32LE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 4, 4294967295, 0),
                c.TYPED_ARRAY_SUPPORT
                    ? ((this[t + 3] = e >>> 24), (this[t + 2] = e >>> 16), (this[t + 1] = e >>> 8), (this[t] = 255 & e))
                    : B(this, e, t, !0),
                t + 4
            );
        }),
        (c.prototype.writeUInt32BE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 4, 4294967295, 0),
                c.TYPED_ARRAY_SUPPORT
                    ? ((this[t] = e >>> 24), (this[t + 1] = e >>> 16), (this[t + 2] = e >>> 8), (this[t + 3] = 255 & e))
                    : B(this, e, t, !1),
                t + 4
            );
        }),
        (c.prototype.writeIntLE = function (e, t, o, n) {
            if (((e = +e), (t |= 0), !n)) {
                var i = Math.pow(2, 8 * o - 1);
                G(this, e, t, o, i - 1, -i);
            }
            var r = 0,
                a = 1,
                s = 0;
            for (this[t] = 255 & e; ++r < o && (a *= 256); ) {
                e < 0 && 0 === s && 0 !== this[t + r - 1] && (s = 1), (this[t + r] = (((e / a) >> 0) - s) & 255);
            }
            return t + o;
        }),
        (c.prototype.writeIntBE = function (e, t, o, n) {
            if (((e = +e), (t |= 0), !n)) {
                var i = Math.pow(2, 8 * o - 1);
                G(this, e, t, o, i - 1, -i);
            }
            var r = o - 1,
                a = 1,
                s = 0;
            for (this[t + r] = 255 & e; --r >= 0 && (a *= 256); ) {
                e < 0 && 0 === s && 0 !== this[t + r + 1] && (s = 1), (this[t + r] = (((e / a) >> 0) - s) & 255);
            }
            return t + o;
        }),
        (c.prototype.writeInt8 = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 1, 127, -128),
                c.TYPED_ARRAY_SUPPORT || (e = Math.floor(e)),
                e < 0 && (e = 255 + e + 1),
                (this[t] = 255 & e),
                t + 1
            );
        }),
        (c.prototype.writeInt16LE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 2, 32767, -32768),
                c.TYPED_ARRAY_SUPPORT ? ((this[t] = 255 & e), (this[t + 1] = e >>> 8)) : x(this, e, t, !0),
                t + 2
            );
        }),
        (c.prototype.writeInt16BE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 2, 32767, -32768),
                c.TYPED_ARRAY_SUPPORT ? ((this[t] = e >>> 8), (this[t + 1] = 255 & e)) : x(this, e, t, !1),
                t + 2
            );
        }),
        (c.prototype.writeInt32LE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 4, 2147483647, -2147483648),
                c.TYPED_ARRAY_SUPPORT
                    ? ((this[t] = 255 & e), (this[t + 1] = e >>> 8), (this[t + 2] = e >>> 16), (this[t + 3] = e >>> 24))
                    : B(this, e, t, !0),
                t + 4
            );
        }),
        (c.prototype.writeInt32BE = function (e, t, o) {
            return (
                (e = +e),
                (t |= 0),
                o || G(this, e, t, 4, 2147483647, -2147483648),
                e < 0 && (e = 4294967295 + e + 1),
                c.TYPED_ARRAY_SUPPORT
                    ? ((this[t] = e >>> 24), (this[t + 1] = e >>> 16), (this[t + 2] = e >>> 8), (this[t + 3] = 255 & e))
                    : B(this, e, t, !1),
                t + 4
            );
        }),
        (c.prototype.writeFloatLE = function (e, t, o) {
            return V(this, e, t, !0, o);
        }),
        (c.prototype.writeFloatBE = function (e, t, o) {
            return V(this, e, t, !1, o);
        }),
        (c.prototype.writeDoubleLE = function (e, t, o) {
            return H(this, e, t, !0, o);
        }),
        (c.prototype.writeDoubleBE = function (e, t, o) {
            return H(this, e, t, !1, o);
        }),
        (c.prototype.copy = function (e, t, o, n) {
            if (
                (o || (o = 0),
                n || 0 === n || (n = this.length),
                t >= e.length && (t = e.length),
                t || (t = 0),
                n > 0 && n < o && (n = o),
                n === o)
            )
                return 0;
            if (0 === e.length || 0 === this.length) return 0;
            if (t < 0) throw new RangeError("targetStart out of bounds");
            if (o < 0 || o >= this.length) throw new RangeError("sourceStart out of bounds");
            if (n < 0) throw new RangeError("sourceEnd out of bounds");
            n > this.length && (n = this.length), e.length - t < n - o && (n = e.length - t + o);
            var i,
                r = n - o;
            if (this === e && o < t && t < n)
                for (i = r - 1; i >= 0; --i) {
                    e[i + t] = this[i + o];
                }
            else if (r < 1e3 || !c.TYPED_ARRAY_SUPPORT)
                for (i = 0; i < r; ++i) {
                    e[i + t] = this[i + o];
                }
            else Uint8Array.prototype.set.call(e, this.subarray(o, o + r), t);
            return r;
        }),
        (c.prototype.fill = function (e, t, o, n) {
            if ("string" == typeof e) {
                if (
                    ("string" == typeof t
                        ? ((n = t), (t = 0), (o = this.length))
                        : "string" == typeof o && ((n = o), (o = this.length)),
                    1 === e.length)
                ) {
                    var i = e.charCodeAt(0);
                    i < 256 && (e = i);
                }
                if (void 0 !== n && "string" != typeof n) throw new TypeError("encoding must be a string");
                if ("string" == typeof n && !c.isEncoding(n)) throw new TypeError("Unknown encoding: " + n);
            } else "number" == typeof e && (e &= 255);
            if (t < 0 || this.length < t || this.length < o) throw new RangeError("Out of range index");
            if (o <= t) return this;
            var r;
            if (((t >>>= 0), (o = void 0 === o ? this.length : o >>> 0), e || (e = 0), "number" == typeof e))
                for (r = t; r < o; ++r) {
                    this[r] = e;
                }
            else {
                var a = c.isBuffer(e) ? e : W(new c(e, n).toString()),
                    s = a.length;
                for (r = 0; r < o - t; ++r) {
                    this[r + t] = a[r % s];
                }
            }
            return this;
        });
    var Y = /[^+\/0-9A-Za-z-_]/g;
    function q(e) {
        if ((e = K(e).replace(Y, "")).length < 2) return "";
        for (; e.length % 4 != 0; ) {
            e += "=";
        }
        return e;
    }
    function K(e) {
        return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "");
    }
    function W(e, t) {
        var o;
        t = t || 1 / 0;
        for (var n = e.length, i = null, r = [], a = 0; a < n; ++a) {
            if ((o = e.charCodeAt(a)) > 55295 && o < 57344) {
                if (!i) {
                    if (o > 56319) {
                        (t -= 3) > -1 && r.push(239, 191, 189);
                        continue;
                    }
                    if (a + 1 === n) {
                        (t -= 3) > -1 && r.push(239, 191, 189);
                        continue;
                    }
                    i = o;
                    continue;
                }
                if (o < 56320) {
                    (t -= 3) > -1 && r.push(239, 191, 189), (i = o);
                    continue;
                }
                o = 65536 + (((i - 55296) << 10) | (o - 56320));
            } else i && (t -= 3) > -1 && r.push(239, 191, 189);
            if (((i = null), o < 128)) {
                if ((t -= 1) < 0) break;
                r.push(o);
            } else if (o < 2048) {
                if ((t -= 2) < 0) break;
                r.push((o >> 6) | 192, (63 & o) | 128);
            } else if (o < 65536) {
                if ((t -= 3) < 0) break;
                r.push((o >> 12) | 224, ((o >> 6) & 63) | 128, (63 & o) | 128);
            } else {
                if (!(o < 1114112)) throw new Error("Invalid code point");
                if ((t -= 4) < 0) break;
                r.push((o >> 18) | 240, ((o >> 12) & 63) | 128, ((o >> 6) & 63) | 128, (63 & o) | 128);
            }
        }
        return r;
    }
    function J(e) {
        for (var t = [], o = 0; o < e.length; ++o) {
            t.push(255 & e.charCodeAt(o));
        }
        return t;
    }
    function X(e, t) {
        for (var o, n, i, r = [], a = 0; a < e.length && !((t -= 2) < 0); ++a) {
            (n = (o = e.charCodeAt(a)) >> 8), (i = o % 256), r.push(i), r.push(n);
        }
        return r;
    }
    function Q(e) {
        return n.toByteArray(q(e));
    }
    function z(e, t, o, n) {
        for (var i = 0; i < n && !(i + o >= t.length || i >= e.length); ++i) {
            t[i + o] = e[i];
        }
        return i;
    }
}.call(
    this,
    "undefined" != typeof global
        ? global
        : "undefined" != typeof self
        ? self
        : "undefined" != typeof window
        ? window
        : {}
));
