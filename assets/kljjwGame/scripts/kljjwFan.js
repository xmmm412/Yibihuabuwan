var e = require;
var t = module;
var n;
cc.Class(
    (((n = {
        extends: cc.Component,
        properties: {_isOpen: !1, badManSke: sp.Skeleton},
        onLoad: function onLoad() {
            (this.spriteNode = this.node.getChildByName("sprite")), (this.animNode = this.node.getChildByName("anim"));
        },
        start: function start() {
            (this.spriteNode.active = !0), (this.animNode.active = !1);
        },
        setFanOpenStatu: function setFanOpenStatu(e) {
            e != this._isOpen &&
                (e
                    ? ((this.spriteNode.active = !1),
                      (this.animNode.active = !0),
                      this.badManSke && this.badManSke.setAnimation(0, "fengchui", !0))
                    : ((this.spriteNode.active = !0),
                      (this.animNode.active = !1),
                      this.badManSke && this.badManSke.setAnimation(0, "daiji", !0)),
                (this._isOpen = e));
        }
    }).start = function () {}),
    n)
);
