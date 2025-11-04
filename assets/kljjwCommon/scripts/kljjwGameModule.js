var e = require;
var o = module;
var n = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    t = e("Core").Core,
    a = e("kljjwGameConfig"),
    i = e("kljjwGameData"),
    r = e("LoadBundleConfigs").LOAD_TYPE,
    l = {
        loadResMsg: function loadResMsg(e, o, n) {
            cc.loader.loadRes(e, o, function (e, o) {
                e ? console.error("loadResMsg err:", e.message || e) : "function" == typeof n && n(o);
            });
        },
        loadSprite: function loadSprite(e, o, a) {
            t.ResLoader.load(
                n.COMMON,
                e,
                function (e) {
                    (o.spriteFrame = e), "function" == typeof a && a(e);
                },
                cc.SpriteFrame
            );
        },
        getNowLevel: function getNowLevel(e) {
            var o = e;
            return e > a._maxLevel && (o = Math.floor(Math.random() * a._maxLevel + 1)), o;
        },
        preloadNowLevelPrefab: function preloadNowLevelPrefab(e) {
            var o = "lv_" + this.getNowLevel(e);
            t.ResLoader.preload(n.MAP, o, null, r.PREFAB);
        },
        getMusicOrEffectIsOpen: function getMusicOrEffectIsOpen(e) {
            var o = !0,
                n = t.LyCommonUtils.GetLocalStorage(e);
            return n && n.length >= 1 ? (o = "true" == n) : t.LyCommonUtils.SaveLocalStorage(e, !0), o;
        },
        getHavingSkinArray: function getHavingSkinArray() {
            var e = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                o = t.LyCommonUtils.GetLocalStorage(a.LOCAL_DATA_NAMES.HAVINGSKIN);
            if (o && o.length >= 1) {
                var n = null;
                n = "object" == (typeof o === "undefined" ? "undefined" : typeof o) ? o : o.split(",");
                for (var i = 0; i < n.length; i++) {
                    e[i] = parseInt(n[i]);
                }
            } else t.LyCommonUtils.SaveLocalStorage(a.LOCAL_DATA_NAMES.HAVINGSKIN, e);
            return e;
        },
        addSkin: function addSkin(e) {
            var o = this.getHavingSkinArray().concat();
            return (o[e - 1] = 1), t.LyCommonUtils.SaveLocalStorage(a.LOCAL_DATA_NAMES.HAVINGSKIN, o), o;
        },
        getNextSkin: function getNextSkin(e) {
            for (var o = e || this.getHavingSkinArray(), n = -1, r = 0; r < o.length; r++) {
                if (0 == o[r]) {
                    n = r + 1;
                    break;
                }
            }
            (i.nextSkin = n), t.LyCommonUtils.SaveLocalStorage(a.LOCAL_DATA_NAMES.NEXTSKIN, n);
        }
    };
o.exports = l;
