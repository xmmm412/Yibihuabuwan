"use strict";
cc._RF.push(module, '1c95b9BmeVD872Nzzpe8Rsg', 'kljjwManBody');
// kljjwGame/scripts/kljjwManBody.js

"use strict";

var e = require;
var t = module;
var n = e("kljjwGameConfig");
cc.Class({
  "extends": cc.Component,
  properties: {
    _isEscape: !1,
    _stopDetection: !1
  },
  onLoad: function onLoad() {
    this.mMan = this.node.parent.getComponent("kljjwMan");
  },
  start: function start() {},
  onBeginContact: function onBeginContact() {},
  onEndContact: function onEndContact(e, t, i) {
    i.node.group != n.PHYSICS_GROUP.STON || this._stopDetection || (this._stopDetection = !0, this.mMan.isBadMan ? this.mMan.setNowManDied() : this.mMan.setNowManEscape());
  },
  onPreSolve: function onPreSolve() {},
  onPostSolve: function onPostSolve() {}
});

cc._RF.pop();