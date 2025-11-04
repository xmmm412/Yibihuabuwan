var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = e("MathUtil"),
    i = (function () {
        function e() {}
        return (
            (e.matchCharacters = function (e, t) {
                void 0 === t && (t = 0);
                var o = /[\u4e00-\u9fa5]/;
                switch (t) {
                    case 0:
                        o = /^[\u4e00-\u9fa5]+$/;
                        break;
                    case 1:
                        o = /\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}/;
                        break;
                    case 2:
                        o = /0?(13|14|15|18)[0-9]{9}/;
                        break;
                    case 3:
                        o = /[A-Za-z0-9_\-\u4e00-\u9fa5]+/;
                        break;
                    case 4:
                        o = /-?[1-9]\d*/;
                }
                return o.test(e);
            }),
            (e.getMinDistancePointIndex = function (e, t) {
                var o = 0,
                    i = {x: 0, y: 0};
                o = n.default.getDistance(e, t[0][0]);
                for (var r = 0; r < t.length; r++) {
                    for (var a = t[r], s = 0; s < a.length; s++) {
                        var c = a[s],
                            l = n.default.getDistance(e, c);
                        o > l && ((o = l), (i = {x: r, y: s}));
                    }
                }
                return cc.v2(i.x, i.y);
            }),
            (e.getValueByIndexFromArray = function (e, t) {
                for (var o = [], n = 0; n < e.length; n++) {
                    var i = e[n],
                        r = t[i.x][i.y];
                    o.push(cc.v2(r.x, r.y));
                }
                return o;
            }),
            (e.getUUID = function () {
                return (function (e, t) {
                    var o,
                        n = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),
                        i = [];
                    for (t = t || n.length, o = 0; o < 16; o++) {
                        i[o] = n[0 | (Math.random() * t)];
                    }
                    return i.join("");
                })(0, 16);
            }),
            (e.changeSlot = function (e, t, o) {
                var n = e.findSlot(t).attachment,
                    i = new sp.SkeletonTexture({width: o.width, height: o.height});
                i.setRealTexture(o);
                var r = new sp.spine.TextureAtlasPage();
                (r.name = o.name),
                    (r.uWrap = sp.spine.TextureWrap.ClampToEdge),
                    (r.vWrap = sp.spine.TextureWrap.ClampToEdge),
                    (r.texture = i),
                    r.texture.setWraps(r.uWrap, r.vWrap),
                    (r.width = o.width),
                    (r.height = o.height);
                var a = new sp.spine.TextureAtlasRegion();
                (a.page = r),
                    (a.width = o.width),
                    (a.height = o.height),
                    (a.originalWidth = o.width),
                    (a.originalHeight = o.height),
                    (a.rotate = !1),
                    (a.u = 0),
                    (a.v = 0),
                    (a.u2 = 1),
                    (a.v2 = 1),
                    (a.texture = i),
                    (n.region = a),
                    n instanceof sp.spine.MeshAttachment ? n.updateUVs() : (n.setRegion(a), n.updateOffset()),
                    e.invalidAnimationCache();
            }),
            (e.drawLineOfDashes = function (e, t, o, n, i, r) {
                if ((void 0 === n && (n = !0), void 0 === i && (i = 15), void 0 === r && (r = 20), e)) {
                    for (
                        var a = o.sub(t),
                            s = a.normalize(),
                            c = a.mag(),
                            l = s.mul(i + r),
                            u = s.mul(i),
                            f = Math.floor(c / (i + r)),
                            d = 0;
                        d < f;
                        ++d
                    ) {
                        var p = t.add(l.mul(d));
                        e.moveTo(p.x, p.y);
                        var h = p.add(u);
                        e.lineTo(h.x, h.y);
                    }
                    var _ = t.add(l.mul(f));
                    e.moveTo(_.x, _.y),
                        i < c - (i + r) * f ? ((h = _.add(u)), e.lineTo(h.x, h.y)) : e.lineTo(o.x, o.y),
                        n && e.stroke();
                }
            }),
            (e.getCirclePoints = function (e, t, o, n) {
                void 0 === n && (n = 60);
                for (var i = [], r = (Math.PI / 180) * Math.round(360 / o), a = 0; a < o; a++) {
                    var s = t.x + e * Math.sin(r * a),
                        c = t.y + e * Math.cos(r * a);
                    i.unshift(cc.v3(s + Math.random() * n, c + Math.random() * n, 0));
                }
                return i;
            }),
            e
        );
    })();
o.default = i;
