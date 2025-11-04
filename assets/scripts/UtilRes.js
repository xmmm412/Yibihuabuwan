var e = require;
var t = module;
var o = e("UtilLog"),
    n = {
        _preloadAnys: new Map(),
        preload: function preload(e, t) {
            void 0 === e && (e = []);
            var n = this,
                i = 0;
            if (e.length <= 0) o.logError("UtilRes - preload - err: lenght <= 0");
            else
                for (
                    var r = function r(_r, a, s) {
                            n.hasRes(_r)
                                ? ++i >= e.length && "function" == typeof t && t()
                                : cc.loader.loadRes(s, a, function (a, s) {
                                      a ? o.logError("UtilRes - preload - err:", a) : n._preloadAnys.set(_r, s),
                                          ++i >= e.length && "function" == typeof t && t();
                                  });
                        },
                        a = 0;
                    a < e.length;
                    a++
                ) {
                    var s = e[a];
                    "object" == (typeof s === "undefined" ? "undefined" : typeof s) && r(s.key, s.type, s.path);
                }
        },
        hasRes: function hasRes(e) {
            return this._preloadAnys.has(e);
        },
        getRes: function getRes(e) {
            return this.hasRes(e) ? this._preloadAnys.get(e) : null;
        },
        deleteRes: function deleteRes(e) {
            this.hasRes(e) && (cc.loader.releaseAsset(this.getRes(e)), this._preloadAnys.delete(e));
        },
        clearAllRes: function clearAllRes() {
            for (var e = this._preloadAnys.entries(), t = e.next(); !t.done; t = e.next()) {
                var o = t.value[1];
                cc.loader.releaseAsset(o);
            }
            this._preloadAnys.clear();
        }
    };
t.exports = n;
