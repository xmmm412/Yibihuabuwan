var e = require;
var t = module;
var o = e("UtilLog"),
    n = e("UtilStorage"),
    i = e("UtilConfig"),
    r = {
        _mIsInited: !1,
        _mIsNeedSave: !1,
        _mGoodsMap: null,
        init: function init() {
            if (!this._mIsInited) {
                var e = n.getLocal("key_utilGoodsMap");
                null == e || "" === e
                    ? ((this._mGoodsMap = {}), (this._mIsNeedSave = !0))
                    : ((this._mGoodsMap = JSON.parse(e)), (this._mIsNeedSave = !1)),
                    this.save(),
                    (this._mIsInited = !0);
            }
        },
        save: function save() {
            if (this._mIsNeedSave) {
                var e = JSON.stringify(this._mGoodsMap);
                n.setLocal("key_utilGoodsMap", e), (this._mIsNeedSave = !1);
            } else o.logTrace("UtilGoods - save - no need save");
        },
        updateGoods: function updateGoods(e) {
            for (var t = (e.userGoods || new Map()).entries(), o = t.next(); !o.done; o = t.next()) {
                var n = o.value[0],
                    i = o.value[1];
                (i = parseInt(i) || 0), (this._mGoodsMap[n] = i);
            }
        },
        submitGoods: function submitGoods() {
            if (ly) {
                var e = ly.getSelfUser();
                if (e) {
                    var t = e.getUserGoods();
                    if (t)
                        for (var o in this._mGoodsMap) {
                            t.setGoodsNum(o, this._mGoodsMap[o]);
                        }
                    else console.log("UtilGoods - submitGoods - not find userGoods. offline!");
                } else console.log("UtilGoods - submitGoods - not find user. offline!");
            } else console.log("UtilGoods - submitGoods - not find ly. offline!");
        },
        submitGoodsById: function submitGoodsById(e) {
            if (ly) {
                var t = ly.getSelfUser();
                if (t) {
                    var o = t.getUserGoods();
                    o
                        ? o.setGoodsNum(e, this._mGoodsMap[e])
                        : console.log("UtilGoods - submitGoodsById - not find userGoods. offline!");
                } else console.log("UtilGoods - submitGoodsById - not find user. offline!");
            } else console.log("UtilGoods - submitGoodsById - not find ly. offline!");
        },
        getGoodsDefaultNum: function getGoodsDefaultNum(e) {
            return i.GOODS_DEFAULT_NUM[e] || 0;
        },
        getGoodsName: function getGoodsName(e) {
            return i.GOODS_NAME[e] || "";
        },
        getGoodsNum: function getGoodsNum(e) {
            var t = 0,
                o = this._mGoodsMap[e];
            return (
                null == o || "" === o
                    ? ((t = this.getGoodsDefaultNum(e)), this.setGoodsNum(e, t))
                    : (t = parseInt(o) || 0),
                t
            );
        },
        setGoodsNum: function setGoodsNum(e, t) {
            (t = parseInt(t) || 0),
                (this._mGoodsMap[e] = t),
                (this._mIsNeedSave = !0),
                this.save(),
                this.submitGoodsById(e);
        },
        addGoodsNum: function addGoodsNum(e, t) {
            var o = this.getGoodsNum(e) + (parseInt(t) || 0);
            (o = o > 0 ? o : 0),
                (this._mGoodsMap[e] = o),
                (this._mIsNeedSave = !0),
                this.save(),
                this.submitGoodsById(e);
        },
        getRandomGoods: function getRandomGoods(e, t) {
            for (var o = new Array(), n = e; n <= t; n++) {
                this.getGoodsNum(n) || o.push(n);
            }
            return o[Math.floor(Math.random() * o.length)];
        },
        getGoodsUnlockedIntegral: function getGoodsUnlockedIntegral(e) {
            return i.UNLOCK_INTEGRAL[e] || 0;
        }
    };
t.exports = r;
