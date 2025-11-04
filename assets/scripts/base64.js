var e = require;
var t = module;
var o = exports;
(function (e) {
    var n =
        (this && this.__spreadArrays) ||
        function () {
            for (var e = 0, t = 0, o = arguments.length; t < o; t++) {
                e += arguments[t].length;
            }
            var n = Array(e),
                i = 0;
            for (t = 0; t < o; t++) {
                for (var r = arguments[t], a = 0, s = r.length; a < s; a++, i++) {
                    n[i] = r[a];
                }
            }
            return n;
        };
    Object.defineProperty(o, "__esModule", {value: !0}),
        (o.Base64 =
            o.extendBuiltins =
            o.extendUint8Array =
            o.extendString =
            o.toUint8Array =
            o.fromUint8Array =
            o.isValid =
            o.decode =
            o.btou =
            o.encodeURL =
            o.encodeURI =
            o.encode =
            o.utob =
            o.toBase64 =
            o.fromBase64 =
            o.btoaPolyfill =
            o.btoa =
            o.atobPolyfill =
            o.atob =
            o.VERSION =
            o.version =
                void 0),
        (o.version = "3.6.0"),
        (o.VERSION = "3.6.0");
    var i,
        r = "function" == typeof atob,
        a = "function" == typeof btoa,
        s = "function" == typeof e,
        c = "function" == typeof TextDecoder ? new TextDecoder() : void 0,
        l = "function" == typeof TextEncoder ? new TextEncoder() : void 0,
        u = n("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="),
        f =
            ((i = {}),
            u.forEach(function (e, t) {
                return (i[e] = t);
            }),
            i),
        d = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/,
        p = String.fromCharCode.bind(String),
        h =
            "function" == typeof Uint8Array.from
                ? Uint8Array.from.bind(Uint8Array)
                : function (e, t) {
                      return (
                          void 0 === t &&
                              (t = function t(e) {
                                  return e;
                              }),
                          new Uint8Array(Array.prototype.slice.call(e, 0).map(t))
                      );
                  },
        _ = function _(e) {
            return e
                .replace(/[+\/]/g, function (e) {
                    return "+" == e ? "-" : "_";
                })
                .replace(/=+$/m, "");
        },
        g = function g(e) {
            return e.replace(/[^A-Za-z0-9\+\/]/g, "");
        },
        m = function m(e) {
            for (var t, o, n, i, r = "", a = e.length % 3, s = 0; s < e.length; ) {
                if ((o = e.charCodeAt(s++)) > 255 || (n = e.charCodeAt(s++)) > 255 || (i = e.charCodeAt(s++)) > 255)
                    throw new TypeError("invalid character found");
                r += u[((t = (o << 16) | (n << 8) | i) >> 18) & 63] + u[(t >> 12) & 63] + u[(t >> 6) & 63] + u[63 & t];
            }
            return a ? r.slice(0, a - 3) + "===".substring(a) : r;
        };
    o.btoaPolyfill = m;
    var A = a
        ? function (e) {
              return btoa(e);
          }
        : s
        ? function (t) {
              return e.from(t, "binary").toString("base64");
          }
        : m;
    o.btoa = A;
    var y = s
            ? function (t) {
                  return e.from(t).toString("base64");
              }
            : function (e) {
                  for (var t = [], o = 0, n = e.length; o < n; o += 4096) {
                      t.push(p.apply(null, e.subarray(o, o + 4096)));
                  }
                  return A(t.join(""));
              },
        v = function v(e, t) {
            return void 0 === t && (t = !1), t ? _(y(e)) : y(e);
        };
    o.fromUint8Array = v;
    var E = function E(e) {
            if (e.length < 2)
                return (t = e.charCodeAt(0)) < 128
                    ? e
                    : t < 2048
                    ? p(192 | (t >>> 6)) + p(128 | (63 & t))
                    : p(224 | ((t >>> 12) & 15)) + p(128 | ((t >>> 6) & 63)) + p(128 | (63 & t));
            var t = 65536 + 1024 * (e.charCodeAt(0) - 55296) + (e.charCodeAt(1) - 56320);
            return (
                p(240 | ((t >>> 18) & 7)) + p(128 | ((t >>> 12) & 63)) + p(128 | ((t >>> 6) & 63)) + p(128 | (63 & t))
            );
        },
        C = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
        I = function I(e) {
            return e.replace(C, E);
        };
    o.utob = I;
    var N = s
            ? function (t) {
                  return e.from(t, "utf8").toString("base64");
              }
            : l
            ? function (e) {
                  return y(l.encode(e));
              }
            : function (e) {
                  return A(I(e));
              },
        S = function S(e, t) {
            return void 0 === t && (t = !1), t ? _(N(e)) : N(e);
        };
    (o.toBase64 = S), (o.encode = S);
    var w = function w(e) {
        return S(e, !0);
    };
    (o.encodeURI = w), (o.encodeURL = w);
    var T = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,
        L = function L(e) {
            switch (e.length) {
                case 4:
                    var t =
                        (((7 & e.charCodeAt(0)) << 18) |
                            ((63 & e.charCodeAt(1)) << 12) |
                            ((63 & e.charCodeAt(2)) << 6) |
                            (63 & e.charCodeAt(3))) -
                        65536;
                    return p(55296 + (t >>> 10)) + p(56320 + (1023 & t));
                case 3:
                    return p(((15 & e.charCodeAt(0)) << 12) | ((63 & e.charCodeAt(1)) << 6) | (63 & e.charCodeAt(2)));
                default:
                    return p(((31 & e.charCodeAt(0)) << 6) | (63 & e.charCodeAt(1)));
            }
        },
        R = function R(e) {
            return e.replace(T, L);
        };
    o.btou = R;
    var b = function b(e) {
        if (((e = e.replace(/\s+/g, "")), !d.test(e))) throw new TypeError("malformed base64.");
        e += "==".slice(2 - (3 & e.length));
        for (var t, o, n, i = "", r = 0; r < e.length; ) {
            (t =
                (f[e.charAt(r++)] << 18) |
                (f[e.charAt(r++)] << 12) |
                ((o = f[e.charAt(r++)]) << 6) |
                (n = f[e.charAt(r++)])),
                (i +=
                    64 === o
                        ? p((t >> 16) & 255)
                        : 64 === n
                        ? p((t >> 16) & 255, (t >> 8) & 255)
                        : p((t >> 16) & 255, (t >> 8) & 255, 255 & t));
        }
        return i;
    };
    o.atobPolyfill = b;
    var M = r
        ? function (e) {
              return atob(g(e));
          }
        : s
        ? function (t) {
              return e.from(t, "base64").toString("binary");
          }
        : b;
    o.atob = M;
    var O = s
            ? function (t) {
                  return h(e.from(t, "base64"));
              }
            : function (e) {
                  return h(M(e), function (e) {
                      return e.charCodeAt(0);
                  });
              },
        P = function P(e) {
            return O(D(e));
        };
    o.toUint8Array = P;
    var U = s
            ? function (t) {
                  return e.from(t, "base64").toString("utf8");
              }
            : c
            ? function (e) {
                  return c.decode(O(e));
              }
            : function (e) {
                  return R(M(e));
              },
        D = function D(e) {
            return g(
                e.replace(/[-_]/g, function (e) {
                    return "-" == e ? "+" : "/";
                })
            );
        },
        k = function k(e) {
            return U(D(e));
        };
    (o.fromBase64 = k), (o.decode = k);
    var F = function F(e) {
        if ("string" != typeof e) return !1;
        var t = e.replace(/\s+/g, "").replace(/=+$/, "");
        return !/[^\s0-9a-zA-Z\+/]/.test(t) || !/[^\s0-9a-zA-Z\-_]/.test(t);
    };
    o.isValid = F;
    var G = function G(e) {
            return {value: e, enumerable: !1, writable: !0, configurable: !0};
        },
        x = function x() {
            var e = function e(_e2, t) {
                return Object.defineProperty(String.prototype, _e2, G(t));
            };
            e("fromBase64", function () {
                return k(this);
            }),
                e("toBase64", function (e) {
                    return S(this, e);
                }),
                e("toBase64URI", function () {
                    return S(this, !0);
                }),
                e("toBase64URL", function () {
                    return S(this, !0);
                }),
                e("toUint8Array", function () {
                    return P(this);
                });
        };
    o.extendString = x;
    var B = function B() {
        var e = function e(_e3, t) {
            return Object.defineProperty(Uint8Array.prototype, _e3, G(t));
        };
        e("toBase64", function (e) {
            return v(this, e);
        }),
            e("toBase64URI", function () {
                return v(this, !0);
            }),
            e("toBase64URL", function () {
                return v(this, !0);
            });
    };
    o.extendUint8Array = B;
    var j = function j() {
        x(), B();
    };
    o.extendBuiltins = j;
    var V = {
        version: "3.6.0",
        VERSION: "3.6.0",
        atob: M,
        atobPolyfill: b,
        btoa: A,
        btoaPolyfill: m,
        fromBase64: k,
        toBase64: S,
        encode: S,
        encodeURI: w,
        encodeURL: w,
        utob: I,
        btou: R,
        decode: k,
        isValid: F,
        fromUint8Array: v,
        toUint8Array: P,
        extendString: x,
        extendUint8Array: B,
        extendBuiltins: j
    };
    o.Base64 = V;
}.call(this, e("buffer").Buffer));
