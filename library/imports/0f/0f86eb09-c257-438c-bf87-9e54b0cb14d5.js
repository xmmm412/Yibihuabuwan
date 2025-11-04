"use strict";
cc._RF.push(module, '0f86esJwldDjL+HnlSwyxTV', 'UtilLanguage');
// scripts/UtilLanguage.js

"use strict";

var e = require;
var t = module;
var o = {
    CN: 0,
    EN: 1
  },
  n = [[1, "欢迎进入传奇赛车新手引导, 下面将介绍游戏的主要玩法和规则", ""], [2, "长按屏幕左侧, 赛车将向左漂移", ""], [3, "长按屏幕右侧, 赛车将向右漂移", ""], [4, "赛车回到初始地盘后会根据本次走过的路线完成圈地", ""], [5, "在自己的领域内你是无敌的，前来侵犯领地的敌人要给他们点颜色看看！", ""], [6, "离开自己的领域后碰触对方的拖尾即可完成击杀", ""], [7, "加速道具可以在短时间将赛车的速度提升至最高, 要充分利用这段时间进行击杀和圈地！", ""], [8, "回归道具可以让你瞬间回到从自己的领地出发的位置, 这个道具是保命神技, 把握好时机秀翻敌人吧!", ""], [9, "恭喜您完成新手引导，快去游戏中大杀四方吧！", ""], [10, "初级", ""], [11, "中级", ""], [12, "高级", ""], [13, "大师", ""], [14, "宗师", ""], [15, "存档", ""], [16, "系统正在匹配玩家, 请您耐心等待", ""], [17, "正在等待对方同意, 请您耐心等待", ""], [18, "对方拒绝了您的邀请, 系统将重新匹配其他玩家", ""], [19, "存档", ""], [20, "空挡", ""]],
  i = {
    LANGUAGE_TYPE: o,
    _str_cn_map: null,
    _str_en_map: null,
    init: function init() {
      if (!this._isInited) {
        this._str_cn_map = new Map();
        for (var e = 0; e < n.length; e++) {
          this._str_cn_map.set(n[e][0], n[e][1]);
        }
        this._isInited = !0;
      }
    },
    getString: function getString(e, t) {
      void 0 === t && (t = o.CN);
      var n = null;
      switch (t) {
        case o.CN:
          n = this._str_cn_map.get(e);
      }
      return n;
    }
  };
t.exports = i;

cc._RF.pop();