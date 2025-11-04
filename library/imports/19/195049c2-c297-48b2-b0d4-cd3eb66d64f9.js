"use strict";
cc._RF.push(module, '19504nCwpdIsrDUzT62bWT5', 'LoadBundleConfigs');
// scripts/LoadBundleConfigs.js

"use strict";

var e = require;
var t = module;
var o = exports;
var n, i;
Object.defineProperty(o, "__esModule", {
  value: !0
}), o.LoadBundleConfigs = o.BUNDLE_NAMES = o.LOAD_TYPE = void 0, function (e) {
  e.BUNDLE = "bundle", e.SCENE = "scene", e.DIR = "dir", e.PREFAB = "prefab";
}(n = o.LOAD_TYPE || (o.LOAD_TYPE = {})), function (e) {
  e.COMMON = "CommonBundle", e.LYCOMMON = "https://oss.leyungame.com/proj_smallgame/LyCommonBundle";
}(i = o.BUNDLE_NAMES || (o.BUNDLE_NAMES = {}));
var r = function () {
  function e() {}
  return e.SCHEDULE_TIME = 0.005, e.SCHEDULE_COUNT = 1, e.BEGIN_BUNDLE = i.COMMON, e.BEGIN_SCENE = "hallScene", e.BEGIN_BUNDLES = [i.COMMON], e.BEGIN_DIR = [], e.BEGIN_FILLS = [{
    BUNDLE: i.COMMON,
    PATH: "GUI/hall/prefab/HallPrefab",
    TYPE: n.PREFAB
  }, {
    BUNDLE: i.COMMON,
    PATH: "GUI/hall/prefab/GameLoadPrefab",
    TYPE: n.PREFAB
  }, {
    BUNDLE: i.COMMON,
    PATH: "Common/audio",
    TYPE: n.DIR
  }], e.PRELOAD_FILLS = [], e.LOAD_RATE = {
    Data: 10,
    Bundle: 20,
    DIR: 30,
    FILLS: 18,
    Scene: 20,
    BEGIN: 2
  }, e;
}();
o.LoadBundleConfigs = r;

cc._RF.pop();