var e = require;
var o = module;
var n = e("Core").Core,
    t = e("kljjwGameConfig"),
    a = e("kljjwGameModule"),
    i = {
        nowLv: 1,
        coinNum: 0,
        isOpenMusic: !0,
        nowUseSkin: t.MAN_SKINS.Skin_2,
        havingSkin: [1, 0, 0, 0, 0, 0, 0, 0],
        nextSkin: 2,
        nextSkinGatherRate: 0,
        useSkin: 1,
        nowLvPrefabIndex: 1,
        _isInitData: !1,
        initData: function initData() {
            this._isInitData ||
                ((this._isInitData = !0),
                (i.nowLv = parseInt(n.LyCommonUtils.GetLocalStorage(t.LOCAL_DATA_NAMES.LEVEL, 1))),
                (i.isOpenMusic = a.getMusicOrEffectIsOpen(t.LOCAL_DATA_NAMES.MUSIC)),
                (i.isOpenEffect = a.getMusicOrEffectIsOpen(t.LOCAL_DATA_NAMES.EFFECT)),
                (i.useSkin = parseInt(n.LyCommonUtils.GetLocalStorage(t.LOCAL_DATA_NAMES.USESKIN, 1))),
                (i.nextSkin = parseInt(n.LyCommonUtils.GetLocalStorage(t.LOCAL_DATA_NAMES.NEXTSKIN, 2))),
                (i.nextSkinGatherRate = parseInt(
                    n.LyCommonUtils.GetLocalStorage(t.LOCAL_DATA_NAMES.NEXTSKINGATHERRATE, 0)
                )),
                (i.havingSkin = a.getHavingSkinArray().concat()));
        }
    };
o.exports = i;
