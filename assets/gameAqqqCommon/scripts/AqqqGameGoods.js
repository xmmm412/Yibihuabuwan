var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.AqqqGameGoods = void 0);
var n = e("Core"),
    i = e("AqqqCommon"),
    c = (function () {
        function e() {}
        return (
            (e.init = function () {
                for (var e = 0; e < i.default.MAXChapter + 1; e++) {
                    this.chapter.push(e + 1e4);
                }
            }),
            (e.getDefaultNum = function (t) {
                switch (t) {
                    case e.GoodsId_Skin_1:
                        return 1;
                    case e.GoodsId_Skin_0:
                        return e.GoodsId_Skin_1;
                    case e.GoodsId_Chapter[1]:
                        return i.default.CURRENTLEVEL;
                    default:
                        return 0;
                }
            }),
            (e.getCurrSkin = function () {
                return (e.getGoodsNum(e.GoodsId_Skin_0) - 200).toString();
            }),
            (e.getGoodsNum = function (e) {
                var t = "aqqq_" + e;
                return parseInt(n.Core.LyCommonUtils.GetLocalStorage(t, this.getDefaultNum(e)));
            }),
            (e.setGoodsNum = function (e, t) {
                var o = "aqqq_" + e;
                n.Core.LyCommonUtils.SaveLocalStorage(o, t);
            }),
            (e.addGoodsNum = function (e, t) {
                var o = this.getGoodsNum(e);
                (o += t), this.setGoodsNum(e, o);
            }),
            (e.useGoodsNum = function (e, t) {
                var o = this.getGoodsNum(e);
                return (o -= t), this.setGoodsNum(e, o), !0;
            }),
            (e.GoodsId_Skin_0 = 200),
            (e.GoodsId_Skin_1 = 201),
            (e.GoodsId_Skin_2 = 202),
            (e.GoodsId_Skin_3 = 203),
            (e.GoodsId_Skin_4 = 204),
            (e.GoodsId_Skin_5 = 205),
            (e.GoodsId_Skin_6 = 206),
            (e.GoodsId_Skin_7 = 207),
            (e.GoodsId_Skin_8 = 208),
            (e.GoodsId_Skin_9 = 209),
            (e.GoodsId_Skin_10 = 210),
            (e.GoodsId_Gold = 555),
            (e.chapter = []),
            (e.GoodsId_Chapter = e.chapter),
            e
        );
    })();
o.AqqqGameGoods = c;
