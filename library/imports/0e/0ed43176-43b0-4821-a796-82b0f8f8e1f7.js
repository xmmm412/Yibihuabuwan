"use strict";
cc._RF.push(module, '0ed43F2Q7BIIaeWgrD4+OH3', 'FeedbackBtn');
// CommonBundle/scripts/FeedbackBtn.js

"use strict";

var t = require;
var e = module;
var o = t("PlaformConfig").PLATFORM,
  r = t("Core").Core,
  n = t("PlatformChannelCtrl").PlatformChannelCtrl;
cc.Class({
  "extends": cc.Component,
  properties: {},
  onLoad: function onLoad() {
    var t = !0,
      e = r.PlatformCtrl.getPlatformType();
    if (e == o.CHANNEL) {
      var i = n.queryPlatform();
      "xiaomiAd" != i && "xiaomiMigAd" != i || (t = !1);
    } else e == o.TouTiaoGame && (t = !1);
    this.node.active = t;
  },
  start: function start() {},
  onClickBtn: function onClickBtn() {
    r.PlatformCtrl.openFeedback();
  }
});

cc._RF.pop();