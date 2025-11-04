"use strict";
cc._RF.push(module, '21a9ezareZMTq00QRXZXezW', 'kljjwDrawWater');
// kljjwGame/scripts/kljjwDrawWater.js

"use strict";

var e = require;
var t = module;
cc.Class({
  "extends": cc.Component,
  properties: {
    waterColumn: cc.Node,
    conduit: cc.Node,
    water: cc.Node,
    bottom: cc.Node,
    _isOpen: !1,
    _toEnd: !1
  },
  onLoad: function onLoad() {
    this.bottomWorldPos = this.bottom.convertToWorldSpaceAR(cc.v2(0, 0)), this.waterTop = this.water.getChildByName("top");
  },
  start: function start() {
    this.waterColumn.height = 0;
  },
  update: function update() {
    if (this._isOpen) {
      var e = this.conduit.height,
        t = this.waterTop.convertToWorldSpaceAR(cc.v2(0, 0)),
        n = this.bottom.convertToWorldSpaceAR(cc.v2(0, 0));
      if (t.y >= n.y) {
        var i = this.water.height - 4;
        i = i < 0 ? 0 : i, this.water.height = i;
        var o = this.waterColumn.height + 8;
        o = o > e ? e : o, this.waterColumn.height = o;
      } else this.waterColumn.y += 8, this._toEnd = !0;
    }
  }
});

cc._RF.pop();