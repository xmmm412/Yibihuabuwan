var e = require;
var t = module;
var n = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    i = e("Core").Core,
    o = e("kljjwGameConfig");
e("kljjwGameModule"),
    cc.Class({
        extends: cc.Component,
        properties: {},
        onLoad: function onLoad() {
            (this.mkljjwGameManager = cc.find("Canvas").getComponent("kljjwGameManager")),
                (this.mMainGame = cc.find("Canvas").getComponent("MainGame"));
        },
        start: function start() {},
        addEffect: function addEffect(e, t) {
            var a = this,
                s = this,
                c = t.convertToWorldSpaceAR(cc.v2(0, 0));
            i.ResLoader.load(
                n.EFFECTS,
                "spEffectPrefab/" + e,
                function (t) {
                    var n = cc.instantiate(t);
                    n.name = e;
                    var i = s.mkljjwGameManager.playing.children[0];
                    if (i) {
                        var r = i.convertToNodeSpaceAR(c);
                        i.addChild(n),
                            (n.position = cc.v2(r.x, r.y)),
                            (e != o.SP_EFFECT_NAME.VORTEX &&
                                e != o.SP_EFFECT_NAME.SMALL_HobbyhorseEffect &&
                                e != o.SP_EFFECT_NAME.PURPLECIRCLECOINEFFECT) ||
                                a.scheduleOnce(function () {
                                    n.runAction(
                                        cc.sequence(
                                            cc.fadeOut(1),
                                            cc.callFunc(function () {
                                                n.removeFromParent();
                                            })
                                        )
                                    );
                                }, 0.5);
                    }
                },
                cc.Prefab
            );
        },
        removeEffect: function removeEffect(e) {
            var t = this.mkljjwGameManager.playing.children[0];
            if (t) {
                var n = t.getChildByName(e);
                n && n.removeFromParent();
            }
        }
    });
