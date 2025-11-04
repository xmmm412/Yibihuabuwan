var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", { value: !0 }), (o.gameSaveHCRGameConfig = o.ELEM_GROUNP = void 0);
var i = e("gameSaveHCRGameJsCfg");
(function(e) {
    (e.MAP = "yjhcrMap"),
    (e.MAN = "yjhcrMan"),
    (e.LINE = "yjhcrLine"),
    (e.PORTAL = "yjhcrPortal"),
    (e.DIE = "yjhcrDie"),
    (e.STON = "yjhcrSton"),
    (e.FOOD = "yjhcrFood"),
    (e.TRAMPOLINE = "yjhcrTrampoline"),
    (e.GLASS = "yjhcrGlass"),
    (e.FOOD1 = "yjhcrFood1"),
    (e.BOMB = "yjhcrBomb"),
    (e.THORN = "yjhcrThorn");
})(o.ELEM_GROUNP || (o.ELEM_GROUNP = {}));
var a = (function() {
    function e() {}
    return (
        (e.txtConfig = function(e) {
            for (var t = 0; t < i.txtConfigs.length; t++) {
                var o = i.txtConfigs[t];
                if (o.id == e) return o;
            }
        }),
        (e.txtConfigs = i.txtConfigs),
        (e.LV_RANDOM_LABEL = [
            "你阻止了一场灾难！",
            "兵来将挡水来土掩！",
            "哎呦，不错嘛！",
            "获救了！",
            "好险！",
            "看上去好像还挺好玩~",
            "任务完成！",
            "感谢你。",
            "成功了！",
            "完美！",
            "还好，现在安全了。",
            "总算安全了。",
            "解除了危险！",
            "赞美机智的你。",
            "你太厉害了！",
            "你救下了他。",
            "你真的很强。",
            "你真厉害，死里逃生。",
            "嫉妒是魔鬼。",
            "真是吓人！",
            "哇，你好厉害啊！",
            "我的天，你也太强了吧！",
            "我相信你的实力。",
            "你那么厉害，我可以放心得将背后交于你了。",
            "真恐怖！",
            "真危险！",
            "危险解除了！",
            "真险，差点没挺过来！",
            "不过如此。",
            "多亏了你。",
            "你真优秀！",
            "绝境逢生。",
            "柳暗花明。",
            "九死一生。",
            "化险为夷。",
            "转危为安。",
            "起死回生。",
            "逢凶化吉。",
            "您太有智慧了。",
            "您的思维太活跃了，我根本就跟不上。",
            "您目光如炬，一看您就是一位有思想的人。",
            "别开玩笑了，真是吓人。",
            "您真是帅气。",
            "真是帅气极了！",
            "您总是这么干净利落。",
            "我真佩服您的头脑，您一到便迎刃而解。",
            "您每天都这么精神！",
            "您真厉害，没有完不成的任务。",
            "在同龄人中，您的能力真是出类拔萃。"
        ]),
        e
    );
})();
o.gameSaveHCRGameConfig = a;