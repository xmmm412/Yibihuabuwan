var e = require;
var t = module;
var o = e("UtilLog"),
    n = (Math.PI, Math.PI, {CLOCKWISE: -1, PARALLEL: 0, COUNTERCLOCKWISE: 1}),
    i = {
        POSITIONAL_RELATIONSHIP: n,
        isContainBadWords: function isContainBadWords(e, t) {
            void 0 === t && (t = function t() {}), (e = encodeURI(e));
            var o = ly.ConstInner.URL_DOMAIN_LOGIN + "/common/words_check?text=" + e;
            ly && ly.LyHttp1 && ly.LyHttp1.get
                ? ly.LyHttp1.get(o, function (e) {
                      0 == e.code ? t(!1) : t(!0);
                  })
                : t(!0);
        },
        load: function load(e, t, n) {
            void 0 === t && (t = "png"),
                void 0 === n && (n = function n() {}),
                e
                    ? cc.loader.load({url: e, type: t}, function (e, t) {
                          t ? n(t) : o.logError("UtilFunc - load - load failed. err:", e);
                      })
                    : o.logError("UtilFunc - load - remoteUrl = null");
        },
        loadRes: function loadRes(e, t, n) {
            void 0 === t && (t = cc.SpriteFrame),
                void 0 === n && (n = function n() {}),
                e
                    ? cc.loader.loadRes(e, t, function (e, t) {
                          e ? o.logError("UtilFunc - loadRes - load failed. err:", e) : n(t);
                      })
                    : o.logError("UtilFunc - load - path = null");
        },
        parseBool: (function (e) {
            function t(t) {
                return e.apply(this, arguments);
            }
            return (
                (t.toString = function () {
                    return e.toString();
                }),
                t
            );
        })(function (e) {
            return "boolean" == typeof e
                ? e
                : "bigint" == typeof e
                ? 0 != e
                : "string" == typeof e
                ? "true" == e
                : "number" == typeof e
                ? 0 != e
                : "object" == (typeof e === "undefined" ? "undefined" : typeof e) ||
                  ("function" == typeof e
                      ? parseBool(e()) || !1
                      : "symbol" == (typeof e === "undefined" ? "undefined" : typeof e));
        }),
        deepClone: function deepClone(e) {
            var t = Array.isArray(e) ? [] : {};
            if (!e || "object" != (typeof e === "undefined" ? "undefined" : typeof e)) return e;
            for (var o in e) {
                e.hasOwnProperty(o) && (e[o] && "object" == typeof e[o] ? (t[o] = i.deepClone(e[o])) : (t[o] = e[o]));
            }
            return t;
        },
        deepCloneArray: function deepCloneArray(e) {
            for (var t = [], o = 0, n = e.length; o < n; o++) {
                e[o] instanceof Array ? (t[o] = i.deepCloneArray(e[o])) : (t[o] = e[o]);
            }
            return t;
        },
        deepClone1Array: function deepClone1Array(e) {
            for (var t = [], o = 0; o < e.length; o++) {
                t[o] = e[o];
            }
            return t;
        },
        deepClone2Array: function deepClone2Array(e) {
            for (var t = [], o = 0; o < e.length; o++) {
                t[o] = [];
                for (var n = 0; n < e[o].length; n++) {
                    t[o][n] = e[o][n];
                }
            }
            return t;
        },
        changeParent: function changeParent(e, t, o) {
            var n = i.convertTo(e.position, t, o);
            (e.parent = o), (e.position = n);
        },
        convertTo: function convertTo(e, t, o) {
            return (e = t.convertToWorldSpaceAR(e)), o.convertToNodeSpaceAR(e);
        },
        isCounterclockwise: function isCounterclockwise(e, t) {
            var o = new cc.Vec3(e.x, e.y, 0),
                i = new cc.Vec3(t.x, t.y, 0),
                r = o.cross(i);
            return r.z > 0 ? n.COUNTERCLOCKWISE : 0 == r.z ? n.PARALLEL : n.CLOCKWISE;
        },
        getRadius: function getRadius(e, t) {
            var o = new cc.Vec3(e.x, e.y, 0),
                n = new cc.Vec3(t.x, t.y, 0),
                i = o.cross(t).mag() / o.mag() / n.mag();
            return Math.asinh(i);
        }
    };
t.exports = i;
