var e = require;
var t = module;
var n = e("kljjwLvParent");
cc.Class({
    extends: n,
    properties: {boxs: {type: cc.Node, default: []}},
    start: function start() {},
    judgeGameOver: function judgeGameOver() {
        for (var e = 0; e < this.boxs.length; e++) {
            var t = this.boxs[e];
            (t && t.active) || ((this.mkljjwGameManager._gameIsOver = !0), this.isGameOver(!0));
        }
    },
    update: function update() {
        this.mkljjwGameManager._gameIsOver || this.judgeGameOver();
    }
});
