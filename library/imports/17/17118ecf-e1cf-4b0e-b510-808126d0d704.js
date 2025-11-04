"use strict";
cc._RF.push(module, '171187P4c9LDrUQgIEm0NcE', 'jxdnMStorage');
// jxdnCommon/scripts/jxdnMStorage.js

"use strict";

var x = require;
var y = module;
var t = exports;
t.__esModule = !0, t["default"] = void 0;
var i = {
  readFile: function readFile(x) {
    return JSON.parse(localStorage.getItem(x));
  },
  writeFile: function writeFile(x, y) {
    localStorage.setItem(x, JSON.stringify(y));
  }
};
t["default"] = i, y.exports = t["default"];

cc._RF.pop();