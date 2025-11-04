var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = e("Core"),
    i = (function () {
        function e() {}
        return (
            (e.getLocalStorage = function (e) {
                var t = cc.sys.localStorage.getItem(e);
                if (!t) return null;
                try {
                    return "string" == typeof t && "{" !== t[0] ? JSON.parse(this.decrypt(t)) : t;
                } catch (o) {
                    console.log(o);
                }
            }),
            (e.setLocalStorage = function (e, t) {
                if (t)
                    try {
                        var o = t;
                        "object" == (typeof t === "undefined" ? "undefined" : typeof t) &&
                            (o = this.encrypt(JSON.stringify(t))),
                            cc.sys.localStorage.setItem(e, o);
                    } catch (n) {
                        console.log(n);
                    }
            }),
            (e.encrypt = function (e) {
                for (var t = String.fromCharCode(e.charCodeAt(0) + e.length), o = 1; o < e.length; o++) {
                    t += String.fromCharCode(e.charCodeAt(o) + e.charCodeAt(o - 1));
                }
                return escape(t);
            }),
            (e.decrypt = function (e) {
                e = unescape(e);
                for (var t = String.fromCharCode(e.charCodeAt(0) - e.length), o = 1; o < e.length; o++) {
                    t += String.fromCharCode(e.charCodeAt(o) - t.charCodeAt(o - 1));
                }
                return t;
            }),
            (e.loadImgByUrl = function (e, t, o) {
                e &&
                    cc.loader.load({url: e, type: "png"}, function (e, n) {
                        n && t.node.isValid && ((t.spriteFrame = new cc.SpriteFrame(n)), o && o());
                    });
            }),
            (e.showToast = function (e, t) {
                n.Core.LyUtils.showToast(e, t);
            }),
            (e.loadRes = function (e, t, o) {
                cc.loader.loadRes(e, cc.SpriteFrame, function (e, n) {
                    e || ((t.spriteFrame = n), o && o());
                });
            }),
            (e.toastNode = null),
            (e.currentLvlNum = null),
            (e.drawTaken = 0),
            (e.lastlevel = 1120),
            (e.deathOnARoll = 0),
            (e.lineLengthLeft = 6666),
            (e.hideAD = !1),
            (e.chapterData = null),
            (e.MAXChapter = 120),
            (e.SKINNum = 10),
            (e.CHAPTERDATA = "chapterData"),
            (e.MUSICVOLUME = "musicVolume"),
            (e.EFFECTVOLUME = "effectVolume"),
            (e.CURRENTLEVEL = 4),
            (e.ONESTAR = 1),
            (e.TWOSTARS = 2),
            (e.THREESTARS = 3),
            (e.LOCKED = 0),
            (e.skinDescript = [
                "",
                "喜欢酸的甜，这就是真的我~",
                "兄弟间的，才是真感情",
                "甜蜜蜜，尝起来甜蜜蜜~",
                "我的空虚唯有你能填满~",
                "爱的魔力转圈圈~",
                "抬头仰望，满眼都是你的芬芳",
                "场上场下，我们都是一起哈啤的兄弟！",
                "彼此的心紧紧相扣，温暖你我",
                "跨越种族的羁绊",
                "神秘小球的碰撞究竟会发生什么?"
            ]),
            (e.skinName = [
                ["", ""],
                ["柠檬君", "红柚子"],
                ["绵宝宝", "派海星"],
                ["淘气橙", "可爱瓜"],
                ["甜甜圈", "酥饼干"],
                ["旋涡蓝", "螺旋红"],
                ["憨憨梨", "悠悠莓"],
                ["篮球君", "足球君"],
                ["毛线团", "粉纽扣"],
                ["独眼兽", "章鱼仔"],
                ["怪兽球", "五星珠"]
            ]),
            (e.skinPrice = [0, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800]),
            e
        );
    })();
o.default = i;
