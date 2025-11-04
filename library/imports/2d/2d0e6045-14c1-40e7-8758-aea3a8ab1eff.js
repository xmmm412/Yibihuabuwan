"use strict";
cc._RF.push(module, '2d0e6BFFMFA54dYrqOoqx7/', 'kljjwFanAffect');
// kljjwGame/scripts/kljjwFanAffect.js

"use strict";

var e = require;
var t = module;
cc.Class({
  "extends": cc.Component,
  properties: {
    fanNode: cc.Node,
    isLineSpeed: !0,
    speed: cc.v2(2e4, 0)
  },
  onLoad: function onLoad() {
    this.fanjs = this.fanNode.getComponent("kljjwFan"), this.rigid = this.node.getComponent(cc.RigidBody);
  },
  start: function start() {},
  update: function update() {
    if (this.fanjs._isOpen) if (this.isLineSpeed) this.rigid.applyForceToCenter(this.speed, !0);else {
      var e = this.node.getComponent("kljjwGear");
      e && (e.nowSpeed = 200, this.rigid.angularVelocity = 200);
    }
  }
});

cc._RF.pop();