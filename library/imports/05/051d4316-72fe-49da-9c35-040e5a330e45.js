"use strict";
cc._RF.push(module, '051d4MWcv5J2pw1BA5aMw5F', 'uma.min');
// scripts/uma.min.js

"use strict";

var e = require;
var t = module;
var o = exports;
o.__esModule = !0, o["default"] = void 0;
var n = "[UMENG] -- ",
  i = function () {
    var e = null,
      t = !1;
    function o() {
      this.setDebug = function (e) {
        t = e;
      }, this.d = function () {
        if (t) try {
          "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
        } catch (n) {}
      }, this.i = function () {
        try {
          if (t) try {
            "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
          } catch (n) {}
        } catch (n) {}
      }, this.e = function () {
        if (t) try {
          "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
        } catch (n) {}
      }, this.w = function () {
        if (t) try {
          "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
        } catch (n) {}
      }, this.v = function () {
        if (t) try {
          "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
        } catch (n) {}
      }, this.t = function () {
        if (t) try {
          console.log.apply(console, arguments);
        } catch (n) {}
      }, this.tip = function () {
        try {
          "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
        } catch (n) {}
      }, this.tip_w = function (e) {
        try {
          console.log("%c [UMENG] -- " + e, "background:red; padding: 4px; padding-right: 8px; border-radius: 4px; color: #fff;");
        } catch (e) {}
      }, this.err = function () {
        try {
          "string" == typeof arguments[0] && (arguments[0] = n + arguments[0]), console.log.apply(console, arguments);
        } catch (n) {}
      }, this.repeat = function (e) {
        for (var t = e; t.length < 86;) {
          t += e;
        }
        return t;
      };
    }
    return function () {
      return null === e && (e = new o()), e;
    };
  }(),
  r = function () {
    var e = null;
    function t() {
      var e = {};
      this.useOpenid = function () {
        return !!e.useOpenid;
      }, this.useSwanid = function () {
        return !!e.useSwanid;
      }, this.autoGetOpenid = function () {
        return !!e.autoGetOpenid;
      }, this.appKey = function () {
        return e.appKey;
      }, this.uploadUserInfo = function () {
        return e.uploadUserInfo;
      }, this.enableVerify = function () {
        return e.enableVerify;
      }, this.set = function (t) {
        e = t;
      }, this.get = function () {
        return e;
      }, this.setItem = function (t, o) {
        e[t] = o;
      }, this.getItem = function (t) {
        return e[t];
      };
    }
    return function () {
      return e || (e = new t()), e;
    };
  }();
function a() {}
a.prototype = {
  on: function on(e, t, o) {
    var n = this.e || (this.e = {});
    return (n[e] || (n[e] = [])).push({
      fn: t,
      ctx: o
    }), this;
  },
  once: function once(e, t, o) {
    var n = this;
    function i() {
      n.off(e, i), t.apply(o, arguments);
    }
    return i._ = t, this.on(e, i, o);
  },
  emit: function emit(e) {
    for (var t = [].slice.call(arguments, 1), o = ((this.e || (this.e = {}))[e] || []).slice(), n = 0, i = o.length; n < i; n++) {
      o[n].fn.apply(o[n].ctx, t);
    }
    return this;
  },
  off: function off(e, t) {
    var o = this.e || (this.e = {}),
      n = o[e],
      i = [];
    if (n && t) for (var r = 0, a = n.length; r < a; r++) {
      n[r].fn !== t && n[r].fn._ !== t && i.push(n[r]);
    }
    return i.length ? o[e] = i : delete o[e], this;
  }
};
var s = new a();
function c() {
  return cc ? cc.sys && cc.sys.platform && cc.sys.platform <= 111 && cc.sys.platform >= 108 ? qg || hbs : void 0 : qg || hbs;
}
s.messageType = {
  CONFIG_LOADED: 0,
  UMA_LIB_INITED: 1
};
var l = c(),
  u = new (function () {
    function e() {}
    return e.prototype.setStorage = function (e, t, o) {
      l.setStorage ? l.setStorage({
        key: e,
        value: t,
        success: function success() {
          "function" == typeof o && o(!0);
        },
        fail: function fail() {
          "function" == typeof o && o(!1);
        }
      }) : (localStorage.setItem(e, t), "function" == typeof o && o(!0));
    }, e.prototype.getStorage = function (e, t) {
      if (l.getStorage) l.getStorage({
        key: e,
        success: function success(e) {
          "function" == typeof t && t(e);
        },
        fail: function fail(o, n) {
          i().w(e + "code = : " + n), "function" == typeof t && t();
        }
      });else if (localStorage) {
        var o = localStorage.getItem(e);
        "function" == typeof t && t(o);
      }
    }, e.prototype.removeStorage = function (e, t) {
      l.deleteStorage ? l.deleteStorage({
        key: e,
        success: function success() {
          "function" == typeof t && t(!0);
        },
        fail: function fail() {
          "function" == typeof t && t(!1);
        }
      }) : localStorage && (localStorage.removeItem(e), "function" == typeof t && t(!0));
    }, e.prototype.getSystemInfo = function (e) {
      l.getSystemInfo({
        success: function success(t) {
          var o = {
            model: t.model,
            brand: t.brand,
            screenWidth: t.screenWidth,
            screenHeight: t.screenHeight,
            platform: t.osType,
            pixelRatio: t.pixelRatio,
            platformVersion: t.platformVersionCode,
            language: t.language,
            deviceName: t.model,
            OSVersion: t.osVersionName,
            resolution: "",
            statusBarHeight: t.statusBarHeight
          };
          if (t.system) {
            var n = t.system.split(" ");
            Array.isArray(n) && (!o.platform && (o.platform = n[0]), !o.OSVersion && (o.OSVersion = n[1]));
          }
          var i = Math.round(t.screenWidth * t.pixelRatio),
            r = Math.round(t.screenHeight * t.pixelRatio);
          o.resolution = i > r ? i + "*" + r : r + "*" + i, "function" == typeof e && e(o);
        },
        fail: function fail() {
          "function" == typeof e && e();
        }
      });
    }, e.prototype.getDeviceInfo = function (e) {
      "function" == typeof e && e("");
    }, e.prototype.getNetworkInfo = function (e) {
      l.getNetworkType({
        success: function success(t) {
          "function" == typeof e && e({
            networkAvailable: "none" !== t.networkType,
            networkType: t.networkType
          });
        },
        fail: function fail() {
          "function" == typeof e && e();
        }
      });
    }, e.prototype.request = function (e) {
      var t = e.success,
        o = e.fail,
        n = !1,
        i = null;
      e.success = function (e) {
        n || (i && clearTimeout(i), "function" == typeof t && t(e));
      }, e.fail = function () {
        n || (i && clearTimeout(i), "function" == typeof o && o(!1));
      }, l.request ? l.request(e) : XMLHttpRequest && function (e, t) {
        void 0 === t && (t = !0), (e = e || {}).method = e.method || "GET", e.url = e.url || "", e.success = e.success || function () {}, e.fail = e.fail || function () {};
        var o,
          n,
          i = new XMLHttpRequest(),
          r = [];
        if ("object" == typeof e.data) {
          for (var a in e.data) {
            r.push(a + "=" + encodeURIComponent(e.data[a]));
          }
          o = JSON.stringify(e.data || {}), n = r.join("&");
        } else "string" == typeof e.data && (o = e.data, n = e.data);
        if ("POST" === e.method ? i.open(e.method, e.url, t) : i.open(e.method, e.url + "?" + n || "", t), e.header && "object" == typeof e.header) {
          for (var s in e.header) {
            i.setRequestHeader(s, e.header[s]);
          }
          e.header["content-type"] || e.header["Content-Type"] || i.setRequestHeader("content-type", "text/plain");
        }
        t && (i.timeout = e.timeout || 3e4), i.onreadystatechange = function () {
          if (4 == i.readyState && 200 == i.status) {
            var t = {};
            try {
              t = JSON.parse(i.responseText);
            } catch (e) {}
            e.success({
              data: t,
              status: i.status
            });
          } else 4 == i.readyState && e.fail({
            data: null,
            status: i.status
          });
        }, "POST" === e.method ? i.send(o || "") : i.send();
      }(e, !0), i = setTimeout(function () {
        i && clearTimeout(i), n = !0, "function" == typeof o && o(n);
      }, e.timeout || 3e4);
    }, e.prototype.getSdkType = function () {
      return this.getPlatform() + "mp";
    }, e.prototype.getPlatform = function () {
      return "quickgame";
    }, e.prototype.getUserInfo = function (e) {
      e && e();
    }, e.prototype.getAppInfoSync = function () {
      return {};
    }, e.prototype.onShareAppMessage = function () {}, e.prototype.shareAppMessage = function () {}, e.prototype.getContext = function () {
      return c();
    }, e.prototype.getLaunchOptionsSync = function () {
      var e = null;
      if (e) return e;
      if (!l.getLaunchOptionsSync) return {};
      try {
        e = l.getLaunchOptionsSync();
      } catch (i) {
        e = null;
      }
      return e || {};
    }, e;
  }())(),
  _f = function f(e, t) {
    return (_f = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (e, t) {
      e.__proto__ = t;
    } || function (e, t) {
      for (var o in t) {
        t.hasOwnProperty(o) && (e[o] = t[o]);
      }
    })(e, t);
  };
function d(e, t) {
  function o() {
    this.constructor = e;
  }
  _f(e, t), e.prototype = null === t ? Object.create(t) : (o.prototype = t.prototype, new o());
}
var p,
  h = {
    SESSION_INTERVAL: 3e4,
    LOG_URL: "/quickgamem_logs",
    GET_OPENID_URL: "",
    USERINFO_URL: "/uminiprogram_logs/comm/uif",
    ENDPOINT: "https://umini.shujupie.com",
    ENDPOINTB: "https://ulogs.umeng.com",
    DEVICE_INFO_KEY: "device_info",
    ADVERTISING_ID: "mobile_ad_id",
    ANDROID_ID: "android_id",
    CURRENT_SESSION: "current_session",
    SESSION_PAUSE_TIME: "session_pause_time",
    EVENT_SEND_DEFAULT_INTERVAL: 15e3,
    EVENT_LAST_SEND_TIME: "last_send_time",
    MAX_EVENTID_LENGTH: 128,
    MAX_PROPERTY_KEY_LENGTH: 256,
    MAX_PROPERTY_KEYS_COUNT: 100,
    REPORT_POLICY: "report_policy",
    REPORT_INTERVAL_TIME: "report_interval_time",
    REPORT_POLICY_START_SEND: "1",
    REPORT_POLICY_INTERVAL: "6",
    IMPRINT: "imprint",
    SEED_VERSION: "1.0.0",
    IMPL_VERSION: "2.7.2-beta.17928427",
    ALIPAY_AVAILABLE_VERSION: "10.1.52",
    SHARE_PATH: "um_share_path",
    SHARES: "shares",
    REQUESTS: "requests",
    UUID: "um_uuid",
    UUID_SUFFIX: "ud",
    OPENID: "um_od",
    UNIONID: "um_unid",
    ALIPAYID: "um_alipayid",
    USERID: "um_userid",
    PROVIDER: "um_provider",
    SWANID: "um_swanid",
    ANONYMOUSID: "um_anonymousid",
    LAUNCH_OPTIONS: "LAUNCH_OPTIONS",
    UM_SSRC: "_um_ssrc",
    USER_INFO: "user_info",
    IS_ALIYUN: !1
  },
  _ = {
    isNumber: function isNumber(e) {
      return !Number.isNaN(parseInt(e, 10));
    },
    compareVersion: function compareVersion(e, t) {
      for (var o = String(e).split("."), n = String(t).split("."), i = 0; i < Math.max(o.length, n.length); i++) {
        var r = parseInt(o[i] || 0, 10),
          a = parseInt(n[i] || 0, 10);
        if (r > a) return 1;
        if (r < a) return -1;
      }
      return 0;
    },
    getRandomStr: function getRandomStr(e) {
      for (var t = "", o = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"], n = 0; n < Number(e); n++) {
        t += o[Math.round(Math.random() * (o.length - 1))];
      }
      return t;
    },
    clone: function clone(e) {
      return JSON.parse(JSON.stringify(e));
    },
    startsWith: function startsWith(e, t) {
      return !(!e || !t || 0 === t.length || t.length > e.length) && e.substr(0, t.length) === t;
    },
    endsWith: function endsWith(e, t) {
      return !(!t || 0 === e.length || t.length > e.length) && e.substring(e.length - t.length) === t;
    },
    assign: function assign(e) {
      if (null == e) throw new TypeError("Cannot convert undefined or null to object");
      for (var t = Object(e), o = 1; o < arguments.length; o++) {
        var n = arguments[o];
        if (n) for (var i in n) {
          Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
        }
      }
      return t;
    },
    deepEqual: function e(t, o) {
      if (t === o) return !0;
      if (t && "object" == (typeof t === "undefined" ? "undefined" : typeof t) && o && "object" == (typeof o === "undefined" ? "undefined" : typeof o)) {
        if (Object.keys(t).length !== Object.keys(o).length) return !1;
        for (var n in t) {
          if (Object.prototype.hasOwnProperty.call(o, n)) return !1;
          if (!e(t[n], o[n])) return !1;
        }
        return !0;
      }
      return !1;
    },
    trimStart: function trimStart(e, t) {
      if (!e) return "";
      if ("string" == typeof t && t.length) {
        var o = new RegExp("^" + t + "*");
        e = e.replace(o, "");
      } else e = e.replace(/^s*/, "");
      return e;
    },
    trimEnd: function trimEnd(e, t) {
      if (!e) return "";
      var o, n;
      if ("string" == typeof t && t.length) {
        for (o = new RegExp(t), n = e.length; o.test(e.charAt(n));) {
          n -= 1;
        }
        return e.slice(0, n + 1);
      }
      for (o = /s/, n = e.length - 1; o.test(e.charAt(n));) {
        n -= 1;
      }
      return e.slice(0, n + 1);
    },
    isFunction: function isFunction(e) {
      return "function" == typeof e;
    }
  },
  g = function (e) {
    function t() {
      var t = null !== e && e.apply(this, arguments) || this;
      return t._openid = "", t._unionid = "", t._useOpenid = !1, t;
    }
    return d(t, e), t.prototype.initID = function (e) {
      var t = this;
      t._idType = t._useOpenid ? "openid" : "uuid", i().v("id type: ", t._idType), u.getStorage(h.UNIONID, function (e) {
        t._unionid = e;
      }), this._useOpenid ? u.getStorage(h.OPENID, function (o) {
        t._openid = o, e && e();
      }) : e && e();
    }, t.prototype.setUseOpenid = function (e) {
      this._useOpenid = e;
    }, t.prototype.setOpenid = function (e) {
      !this._openid && e && (this._openid = e, u.setStorage(h.OPENID, e));
    }, t.prototype.setUnionid = function (e) {
      !this._unionid && e && (this._unionid = e, u.setStorage(h.UNIONID, e));
    }, t.prototype.getIdTracking = function () {
      var t = e.prototype.getIdTracking.call(this);
      return this._openid && (t.openid = this._openid), this._unionid && (t.unionid = this._unionid), this._userid && (t.userid = this._userid), t;
    }, t.prototype.getId = function () {
      return this._useOpenid ? this._openid : this._uuid;
    }, t;
  }(function () {
    function e() {
      this._uuid = "", this._userid = "", this._provider = "", this._idType = "";
    }
    return e.prototype.createUUID = function () {
      return _.getRandomStr(10) + Date.now() + _.getRandomStr(7) + h.UUID_SUFFIX;
    }, e.prototype.initUUID = function (e) {
      var t = this;
      u.getStorage(h.UUID, function (o) {
        o ? t._uuid = o : (t._uuid = t.createUUID(), u.setStorage(h.UUID, t._uuid)), e && e(o);
      });
    }, e.prototype.initUserid = function () {
      var e = this;
      u.getStorage(h.USERID, function (t) {
        !e._userid && t && (e._userid = t, i().v("userId is ", t));
      }), u.getStorage(h.PROVIDER, function (t) {
        !e._provider && t && (e._provider = t, i().v("provider is ", t));
      });
    }, e.prototype.init = function (e) {
      var t = this;
      t.initUUID(function () {
        t.initUserid(), t.initID(e);
      });
    }, e.prototype.setUserid = function (e, t) {
      !this._userid && e && (this._userid = e, this._provider = t, u.setStorage(h.USERID, e), u.setStorage(h.PROVIDER, t));
    }, e.prototype.getUserId = function () {
      return this._userid;
    }, e.prototype.getProvider = function () {
      return this._provider;
    }, e.prototype.getIdType = function () {
      return this._idType;
    }, e.prototype.getIdTracking = function () {
      var e = {};
      return this._uuid && (e.uuid = this._uuid), this._userid && (e.userid = this._userid), e;
    }, e;
  }()),
  m = c(),
  A = function (e) {
    function t() {
      return null !== e && e.apply(this, arguments) || this;
    }
    return d(t, e), t.prototype.getOpenIdAsync = function (e, t) {
      var o = this;
      m.login({
        success: function success(n) {
          n.code ? u.request({
            url: h.ENDPOINT + h.GET_OPENID_URL,
            method: "GET",
            data: {
              key: e,
              code: n.code
            },
            success: function success(e) {
              if (e && 200 === e.statusCode && e.data && e.data.data) {
                var n = e.data.data;
                return o.setOpenid(n.oid), o.setUnionid(n.uid), t && t(!0);
              }
              t && t();
            },
            fail: function fail(e) {
              i().v("wx request failed...", e), t && t();
            }
          }) : t && t();
        },
        fail: function fail() {
          t && t();
        }
      });
    }, t;
  }(g),
  y = (p = null, function () {
    return p || (p = new A()), p;
  }),
  v = function () {
    var e = null;
    function t() {
      var e = !1,
        t = null,
        o = [];
      this.addPageStart = function (o) {
        o && !e && (t = {
          ts: Date.now(),
          path: o,
          page_name: o
        }, e = !0);
      }, this.addPageEnd = function (n) {
        if (e && n && t && n === t.page_name) {
          var i = Date.now() - t.ts;
          t.duration = Math.abs(i), o.push(t), t = null, e = !1;
        }
      }, this.get = function () {
        return o;
      }, this.getCurrentPage = function () {
        return t;
      }, this.clear = function () {
        o.length = 0;
      };
    }
    return function () {
      return e || (e = new t()), e;
    };
  }(),
  E = {},
  C = function () {
    var e = null,
      t = [],
      o = "";
    function n() {
      return {
        add: function add(e, n) {
          i().v("share origin: %o", e);
          var r = {
            title: e && e.title,
            path: e && e.path && e.path.split("?")[0],
            _um_sts: Date.now()
          };
          r.path && r.path.length > 1 && _.startsWith(r.path, "/") && (r.path = _.trimStart(r.path, "/"));
          var a = e.path || "",
            s = y().getId();
          if (s) {
            var c = o.split(","),
              l = (c = c.filter(function (e) {
                return e.length > 0;
              })).indexOf(s);
            l >= 0 && (c = c.slice(0, l)), c.length < 3 && c.push(s);
            var u = c.join(",");
            -1 !== a.indexOf("?") ? a += "&_um_ssrc=" + u : a += "?_um_ssrc=" + u;
            var f = Date.now();
            if (a += "&_um_sts=" + f, n) {
              var d = function (e) {
                  var t = [];
                  for (var o in e) {
                    "_um_ssrc" !== o && "_um_sts" !== o && t.push(o + "=" + e[o]);
                  }
                  return t.join("&");
                }(E),
                p = d ? d + "&_um_ssrc=" + u + "&_um_sts=" + f : "_um_ssrc=" + u + "&_um_sts=" + f;
              e.query = e.query ? e.query + "&_um_ssrc=" + u + "&_um_sts=" + f : p;
            } else e.path = a;
            r._um_ssrc = u, r._um_sts = f;
          }
          return t.push(r), i().v("share: %o", e), e;
        },
        setShareSource: function setShareSource(e) {
          o = e;
        },
        clear: function clear() {
          t.length = 0;
        },
        get: function get() {
          return t;
        }
      };
    }
    return function () {
      return e || (e = new n()), e;
    };
  }(),
  I = function I(e) {
    if (e) try {
      return JSON.stringify(e);
    } catch (e) {}
    return "";
  },
  N = function N(e) {
    if (e) try {
      return JSON.parse(e);
    } catch (e) {}
    return null;
  },
  S = function () {
    var e = null,
      t = "",
      o = null,
      n = !1;
    function i() {
      this.load = function (e) {
        o ? (u.removeStorage(t), e()) : (t = "um_cache_" + r().appKey(), u.getStorage(t, function (i) {
          o = N(i) || {}, n = !0, u.removeStorage(t), e();
        }));
      }, this.save = function () {
        o && u.setStorage(t, I(o));
      }, this.set = function (e, t) {
        o && (o[e] = t);
      }, this.get = function (e) {
        return (o || {})[e];
      }, this.remove = function (e) {
        o && o[e] && delete o[e];
      }, this.getAll = function () {
        return o;
      }, this.clear = function () {
        o = null;
      }, this.has = function (e) {
        return !!this.get(e);
      }, this.isLoaded = function () {
        return n;
      };
    }
    return function () {
      return e || (e = new i()), e;
    };
  }(),
  w = function () {
    var e,
      t,
      o = [],
      n = [];
    function r() {
      if (o.length) {
        var e = S().get("ekvs");
        (function (e) {
          var t = 0;
          for (var o in e) {
            Array.isArray(e[o]) && (t += e[o].length);
          }
          return t;
        })(e) + o.length <= 1e4 && (e = a(e, o), S().set("ekvs", e));
      }
    }
    function a(e, o) {
      var n = (e = e || {})[t];
      return Array.isArray(n) && n.length ? e[t] = n.concat(o) : e[t] = [].concat(o), e;
    }
    return function () {
      return e || (e = {
        addEvent: function addEvent(e) {
          t ? (o.unshift(e), o.length > 1 && (r(), o.length = 0)) : (i().w("session id is null: ", t), n.unshift(e));
        },
        setSessionId: function setSessionId(e) {
          if (t = e, i().v("setSessionId: ", t), Array.isArray(n) && n.length && t) {
            for (var o = 0; o < n.length; o++) {
              this.addEvent(n[o]);
            }
            n.length = 0;
          }
        },
        getEkvs: function getEkvs() {
          var e = S().get("ekvs");
          return o && o.length && (e = a(e, o)), e;
        },
        clear: function clear() {
          S().remove("ekvs"), o.length = 0;
        }
      }), e;
    };
  }(),
  T = "2g",
  L = "3g",
  R = "4g",
  b = "half_session",
  M = "close_session",
  O = "ekv",
  P = ["access", "access_subtype"],
  U = function () {
    var e = null;
    function t() {
      var e = !1,
        t = {};
      function o(e) {
        var o = S().get(h.IMPRINT);
        o && (t.imprint = o), t.device_type = "Phone", t.sdk_version = h.IMPL_VERSION, t.appkey = r().appKey(), u.getDeviceInfo(function (e) {
          t.device_info = e || "";
        });
        var n = u.getAppInfoSync();
        t.appid = n.appId, t.app_env = n.appEnv, t.app_version = n.appVersion, u.getSystemInfo(function (o) {
          u.getNetworkInfo(function (n) {
            var i = function (e, t) {
              var o = {};
              (e = e || {}).safeArea = e.safeArea || {};
              var n = (t = t || {}).networkType;
              "none" === n && (n = "unknown");
              var i = e.model || "",
                r = e.platform || "",
                a = e.brand || "",
                s = a.toLowerCase();
              switch (o.sdk_type = u.getSdkType(), o.platform = u.getPlatform(), o.platform_sdk_version = e.platformSDKVersion, o.platform_version = e.platformVersion, o.resolution = e.resolution, o.pixel_ratio = e.pixelRatio, o.os = r, o.font_size_setting = e.fontSizeSetting, o.device_model = i, o.device_brand = a, o.device_manufacturer = s, o.device_manuid = i, o.device_name = i, o.os_version = e.OSVersion, o.language = e.language, o.theme = e.theme, o.benchmark_level = e.benchmarkLevel, o.status_bar_height = e.statusBarHeight, o.safe_area_top = e.safeArea.top, o.safe_area_left = e.safeArea.left, o.safe_area_right = e.safeArea.right, o.safe_area_bottom = e.safeArea.bottom, o.safe_area_height = e.safeArea.height, o.safe_area_width = e.safeArea.width, o.storage = e.storage, o.screen_width = e.screenWidth, o.screen_height = e.screenHeight, o.host = e.host, n = n ? n.toLowerCase() : "") {
                case R:
                  o.access_subtype = "LTE", o.access = "4G";
                  break;
                case L:
                  o.access_subtype = "CDMA", o.access = "3G";
                  break;
                case T:
                  o.access_subtype = "GRPS", o.access = "2G";
                  break;
                default:
                  o.access = n, delete o.access_subtype;
              }
              return o;
            }(o, n);
            _.assign(t, i), e && e();
          });
        });
      }
      return {
        init: function init() {
          o(function () {
            e = !0;
          });
        },
        isLoaded: function isLoaded() {
          return e;
        },
        get: function get() {
          return t;
        },
        getRealtimeFields: function getRealtimeFields() {
          var e = {};
          return P.forEach(function (o) {
            e[o] = t[o];
          }), e;
        },
        setIdTracking: function setIdTracking(e) {
          this.setItem("id_tracking", e);
        },
        setIdType: function setIdType(e) {
          this.setItem("id_type", e);
        },
        setAppVersion: function setAppVersion(e) {
          this.setItem("app_version", e);
        },
        setSuperProperty: function setSuperProperty(e) {
          t.sp || (t.sp = {}), t.sp.isv = e;
        },
        getSuperProperty: function getSuperProperty() {
          return t && t.sp ? t.sp.isv : "";
        },
        setItem: function setItem(e, o) {
          t[e] = o;
        },
        getItem: function getItem(e) {
          return t[e];
        }
      };
    }
    return {
      instance: function instance() {
        return e || (e = t()), e;
      }
    };
  }(),
  D = function () {
    var e = null,
      t = null,
      o = null;
    return function () {
      return e || (e = {
        resume: function resume(e) {
          var n = !1;
          o || (o = S().get(h.CURRENT_SESSION));
          var r = new Date();
          return t = r.getTime(), !o || !o.end_time || t - o.end_time > h.SESSION_INTERVAL ? (n = !0, function (e) {
            try {
              var t = (o || {}).options || {},
                n = _.assign({}, function (e) {
                  var t = {};
                  for (var o in e) {
                    0 === o.indexOf("_um_") && (t[o] = e[o]);
                  }
                  return i().v("query: ", e), i().v("_um_params: ", t), t;
                }(e.query));
              n.path = e.path || t.path, n.scene = e.scene ? u.getPlatform() + "_" + e.scene : t.scene;
              var r = e.referrerInfo;
              r && (n.referrerAppId = r.appId), i().v("session options: ", n);
              var a = n[h.UM_SSRC];
              a && C().setShareSource(a);
              var s = Date.now();
              o = {
                id: _.getRandomStr(10) + s,
                start_time: s,
                options: n
              };
            } catch (e) {
              i().e("生成新session失败: ", e);
            }
          }(e), i().v("开始新的session(%s): ", o.id, o)) : i().v("延续上一次session(%s): %s ", o.id, r.toLocaleTimeString(), o), n;
        },
        pause: function pause() {
          !function () {
            if (o) {
              var e = new Date();
              o.end_time = e.getTime(), "number" != typeof o.duration && (o.duration = 0), o.duration = o.end_time - t, S().set(h.CURRENT_SESSION, o), i().v("退出会话(%s): %s ", o.id, e.toLocaleTimeString(), o);
            }
          }();
        },
        getCurrentSessionId: function getCurrentSessionId() {
          return (o || {}).id;
        },
        getCurrentSession: function getCurrentSession() {
          return o;
        },
        cloneCurrentSession: function cloneCurrentSession() {
          return _.clone(o);
        }
      }), e;
    };
  }();
function k(e) {
  var t = null;
  switch (e) {
    case b:
      t = function () {
        var e = null,
          t = D().cloneCurrentSession();
        return t && (e = {
          header: {
            st: "1"
          },
          analytics: {
            sessions: [t]
          }
        }), e;
      }();
      break;
    case M:
      t = function () {
        var e = null,
          t = {},
          o = D().cloneCurrentSession();
        if (o) {
          var n = v().get(),
            i = C().get();
          Array.isArray(n) && n.length && (o.pages = _.clone(n)), Array.isArray(i) && i.length && (o.shares = _.clone(i)), v().clear(), C().clear(), t.sessions = [o];
        }
        var r = w().getEkvs();
        return r && (t.ekvs = _.clone(r), w().clear()), (t.sessions || t.ekvs) && (e = {
          analytics: t
        }), e;
      }();
      break;
    case O:
      t = function () {
        var e = null,
          t = w().getEkvs();
        return t && (e = {
          analytics: {
            ekvs: _.clone(t)
          }
        }, w().clear()), e;
      }();
  }
  return t;
}
var F = {
    sessions: "sn",
    ekvs: "e",
    active_user: "active_user"
  },
  G = {
    sdk_type: "sdt",
    access: "ac",
    access_subtype: "acs",
    device_model: "dm",
    language: "lang",
    device_type: "dt",
    device_manufacturer: "dmf",
    device_name: "dn",
    platform_version: "pv",
    id_type: "it",
    font_size_setting: "fss",
    os_version: "ov",
    device_manuid: "did",
    platform_sdk_version: "psv",
    device_brand: "db",
    appkey: "ak",
    _id: "id",
    id_tracking: "itr",
    imprint: "imp",
    sdk_version: "sv",
    resolution: "rl",
    testToken: "ttn",
    theme: "t5",
    benchmark_level: "bml",
    screen_width: "sw",
    screen_height: "sh",
    status_bar_height: "sbh",
    safe_area_top: "sat",
    safe_area_left: "sal",
    safe_area_right: "sar",
    safe_area_bottom: "sab",
    safe_area_height: "sah",
    safe_area_width: "saw",
    pixel_ratio: "pr",
    storage: "s7",
    host: "hs"
  },
  x = {
    uuid: "ud",
    unionid: "und",
    openid: "od",
    anonymousid: "nd",
    alipay_id: "ad",
    device_id: "dd",
    userid: "puid"
  };
function B(e, t) {
  var o = j(e, t);
  return e && e.id_tracking && (o[t.id_tracking || "id_tracking"] = j(e.id_tracking, x)), o;
}
function j(e, t) {
  var o = {};
  for (var n in e) {
    t[n] ? o[t[n]] = e[n] : o[n] = e[n];
  }
  return o;
}
function V(e, t) {
  var o = {};
  if (e) for (var n in e) {
    e[n] && (o[t[n]] = e[n]);
  }
  return o;
}
var H = "";
function Y() {
  return H;
}
var q = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  K = function (e) {
    for (var t = {}, o = 0, n = e.length; o < n; o++) {
      t[e.charAt(o)] = o;
    }
    return t;
  }(q),
  W = String.fromCharCode,
  J = function J(e) {
    if (e.length < 2) return (t = e.charCodeAt(0)) < 128 ? e : t < 2048 ? W(192 | t >>> 6) + W(128 | 63 & t) : W(224 | t >>> 12 & 15) + W(128 | t >>> 6 & 63) + W(128 | 63 & t);
    var t = 65536 + 1024 * (e.charCodeAt(0) - 55296) + (e.charCodeAt(1) - 56320);
    return W(240 | t >>> 18 & 7) + W(128 | t >>> 12 & 63) + W(128 | t >>> 6 & 63) + W(128 | 63 & t);
  },
  X = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
  Q = function Q(e) {
    var t = [0, 2, 1][e.length % 3],
      o = e.charCodeAt(0) << 16 | (e.length > 1 ? e.charCodeAt(1) : 0) << 8 | (e.length > 2 ? e.charCodeAt(2) : 0);
    return [q.charAt(o >>> 18), q.charAt(o >>> 12 & 63), t >= 2 ? "=" : q.charAt(o >>> 6 & 63), t >= 1 ? "=" : q.charAt(63 & o)].join("");
  },
  z = function z(e) {
    return function (e) {
      return e.replace(X, J);
    }(e).replace(/[\s\S]{1,3}/g, Q);
  },
  Z = new RegExp(["[À-ß][-¿]", "[à-ï][-¿]{2}", "[ð-÷][-¿]{3}"].join("|"), "g"),
  $ = function $(e) {
    switch (e.length) {
      case 4:
        var t = ((7 & e.charCodeAt(0)) << 18 | (63 & e.charCodeAt(1)) << 12 | (63 & e.charCodeAt(2)) << 6 | 63 & e.charCodeAt(3)) - 65536;
        return W(55296 + (t >>> 10)) + W(56320 + (1023 & t));
      case 3:
        return W((15 & e.charCodeAt(0)) << 12 | (63 & e.charCodeAt(1)) << 6 | 63 & e.charCodeAt(2));
      default:
        return W((31 & e.charCodeAt(0)) << 6 | 63 & e.charCodeAt(1));
    }
  },
  ee = function ee(e) {
    var t = e.length,
      o = t % 4,
      n = (t > 0 ? K[e.charAt(0)] << 18 : 0) | (t > 1 ? K[e.charAt(1)] << 12 : 0) | (t > 2 ? K[e.charAt(2)] << 6 : 0) | (t > 3 ? K[e.charAt(3)] : 0),
      i = [W(n >>> 16), W(n >>> 8 & 255), W(255 & n)];
    return i.length -= [0, 0, 2, 1][o], i.join("");
  },
  te = function te(e) {
    return function (e) {
      return e.replace(/[\s\S]{1,4}/g, ee);
    }(e).replace(Z, $);
  },
  oe = function oe(e, t) {
    return t ? z(String(e)).replace(/[+\/]/g, function (e) {
      return "+" == e ? "-" : "_";
    }).replace(/=/g, "") : z(String(e));
  },
  ne = function ne(e) {
    return te(String(e).replace(/[-_]/g, function (e) {
      return "-" == e ? "+" : "/";
    }).replace(/[^A-Za-z0-9\+\/]/g, ""));
  },
  ie = new function () {
    var e = "",
      t = this;
    this.set = function (t) {
      e = t;
    }, this.get = function () {
      return e;
    }, this.getImpObj = function () {
      return N(ne(e));
    }, this.getItem = function (e) {
      var o = t.getImpObj();
      return o && o[e] || "";
    }, this.load = function () {
      e = S().get(h.IMPRINT);
    }, this.save = function () {
      e && S().set(h.IMPRINT, e);
    };
  }();
function re(e, t, o, n) {
  U.instance().setIdType(y().getIdType()), U.instance().setIdTracking(y().getIdTracking());
  var r = y().getUserId();
  r && e.analytics && (e.analytics.active_user = {
    puid: r,
    provider: y().getProvider()
  });
  var a = _.clone(U.instance().get());
  e.header = _.assign(a, e.header, {
    ts: Date.now(),
    testToken: Y(),
    traceId: _.getRandomStr(10) + Date.now() + _.getRandomStr(9)
  });
  var s = function (e) {
      return {
        h: B(e.header, G),
        a: V(e.analytics, F)
      };
    }(e),
    c = I(s),
    l = {
      url: h.ENDPOINT + h.LOG_URL,
      method: "POST",
      data: oe(c),
      success: function success(n) {
        var r = n.code || n.status || n.statusCode;
        200 === r || 413 === r ? (i().i("数据发送成功: ", e, c), function (e) {
          e && (U.instance().setItem(h.IMPRINT, e), ie.set(e), ie.save(), i().v("imprint: ", ie.getImpObj()), ie.getItem("ttn_invalid") && (H = ""));
        }((n.data || {}).imprint), "function" == typeof t && t(n)) : (i().w("数据发送失败: ", c), "function" == typeof o && o());
      },
      fail: function fail() {
        i().w("超时: ", c), "function" == typeof o && o();
      },
      complete: function complete() {
        "function" == typeof n && n();
      }
    };
  u.request(_.assign(l, {
    header: {
      "content-type": "text/plain",
      "Msg-Type": u.getSdkType() + "/json"
    }
  }));
}
function ae(e) {
  var t = e,
    o = [];
  this.enqueue = function (e) {
    "number" == typeof t && this.size() >= t && this.dequeue(), o.push(e);
  }, this.dequeue = function () {
    return o.shift();
  }, this.front = function () {
    return o[0];
  }, this.isEmpty = function () {
    return 0 === o.length;
  }, this.clear = function () {
    o.length = 0;
  }, this.size = function () {
    return o.length;
  }, this.items = function () {
    return o;
  }, this.print = function () {
    console.log(o.toString());
  };
}
var se = function () {
    var e = null,
      t = !1,
      o = [],
      n = new ae(50);
    function r(e, t, o) {
      if (U.instance().isLoaded()) {
        t = t || {};
        var i = k(e);
        if (i) {
          var a = U.instance().getRealtimeFields();
          i.header = _.assign({}, i.header, a), i.noCache = t.noCache, n.enqueue(i);
        }
        "function" == typeof o && o();
      } else setTimeout(function () {
        r(e, t, o);
      }, 100);
    }
    function a(e) {
      var t = n.front();
      t ? re(t, function () {
        n.dequeue(), a(e);
      }, function () {
        var t = n.dequeue();
        t && !t.noCache && o.push(t), a(e);
      }) : (o.forEach(function (e) {
        n.enqueue(e);
      }), o.length = 0, e());
    }
    function s(e) {
      y().getId() ? t ? i().i("队列正在发送中") : (t = !0, a(function () {
        t = !1, "function" == typeof e && e();
      })) : (i().i("获取id标识失败，暂缓发送"), "function" == typeof e && e());
    }
    function c() {
      this.send = function (e, t, o) {
        e ? this.add(e, t, function () {
          s(o);
        }) : s(o);
      }, this.add = function (e, t, o) {
        r(e, t, o);
      }, this.load = function () {
        var e = S().get(h.REQUESTS);
        e && e.length && e.forEach(function (e) {
          n.enqueue(e);
        }), S().remove(h.REQUESTS);
      }, this.save = function () {
        S().set(h.REQUESTS, _.clone(n.items())), n.clear();
      };
    }
    return function () {
      return e || (e = new c()), e;
    };
  }(),
  ce = function () {
    var e = null,
      t = null;
    function o() {
      function e(e) {
        if (e && "object" == (typeof e === "undefined" ? "undefined" : typeof e)) {
          var t = S().get(h.USER_INFO);
          return t && _.deepEqual(e, t) || function (e, t) {
            var o = r().appKey(),
              n = u.getSdkType(),
              a = y().getId(),
              s = y().getIdType();
            if (o && n && a && s) {
              var c = {
                  ak: r().appKey(),
                  sdt: u.getSdkType(),
                  uin: e.nickName,
                  uia: e.avatar || e.avatarUrl,
                  uig: e.gender,
                  uit: e.country,
                  uip: e.province,
                  uic: e.city,
                  uil: e.language,
                  id: y().getId(),
                  it: y().getIdType(),
                  age: e.age,
                  cln: e.constellation
                },
                l = JSON.stringify(c);
              l = oe(l), u.request({
                url: h.ENDPOINT + h.USERINFO_URL,
                method: "POST",
                header: {
                  "content-type": "application/x-www-form-urlencoded"
                },
                data: "ui=" + l,
                success: function success(o) {
                  i().v("用户信息上传成功: ", e), t && t(o && o.data && 200 === o.data.code);
                },
                fail: function fail() {
                  i().e("用户信息上传失败: ", e), t && t(!1);
                }
              });
            }
          }(e, function (t) {
            t && S().set(h.USER_INFO, e);
          }), !0;
        }
        return !1;
      }
      this.setUserInfo = function (e) {
        t = e;
      }, this.update = function () {
        e(t) || u.getUserInfo(function (t) {
          e(t);
        });
      };
    }
    return function () {
      return e || (e = new o()), e;
    };
  }();
function le(e, t) {
  this.id = e, this.ts = Date.now();
  var o = typeof t === "undefined" ? "undefined" : typeof t;
  if ("string" === o && t) this[e] = t;else if ("object" === o) for (var n in t) {
    ({}).hasOwnProperty.call(t, n) && (this[n] = t[n]);
  }
}
function ue() {
  var e = !1,
    t = !1,
    o = 0;
  this.init = function (t) {
    i().v("sdk version: " + h.IMPL_VERSION), e ? i().v("Lib重复实例化") : S().load(function () {
      i().v("cache初始化成功: ", S().getAll()), y().setUseOpenid && y().setUseOpenid(r().useOpenid()), y().init(function () {
        U.instance().init(), i().v("Header初始化成功");
      }), e = !0, "function" == typeof t && t(), i().tip("SDK集成成功");
    });
  }, this.resume = function (o) {
    var n;
    e && !t && (i().v("showOptions: ", o), t = !0, r().enableVerify() && o && o.query && (n = o.query._ttn, H = n || H), this._resume(o));
  }, this._resume = function (e) {
    se().load();
    var t = D().resume(e),
      o = D().getCurrentSessionId();
    function n(e, t) {
      y().getId() || e <= 0 || y().getOpenIdAsync(r().appKey(), function (o) {
        o ? (i().v("获取id成功"), se().send()) : (i().v("获取openid失败,启动重试,剩余可用次数", e - 1), setTimeout(function () {
          n(e - 1, t);
        }, t));
      });
    }
    w().setSessionId(o), t && se().add(b, {}, function () {
      y().setUseOpenid && y().setUseOpenid(r().useOpenid()), r().useOpenid() && r().autoGetOpenid() && !y().getId() ? (i().v("get id async"), n(10, 3e3)) : (i().v("session auto send"), se().send());
    });
  }, this.pause = function (n) {
    e && (t = !1, o = 0, D().pause(), r().uploadUserInfo() && ce().update(), se().send(M, {}, function () {
      se().save(), S().save(), i().v("cache save success"), "function" == typeof n && n();
    }));
  }, this.setOpenid = function (e) {
    i().v("setOpenId: %s", e), y().setOpenid(e), se().send();
  }, this.setUnionid = function (e) {
    i().v("setUnionid: %s", e), y().setUnionid(e);
  }, this.setUserid = function (e, t) {
    i().v("setUserid: %s", e, t), y().setUserid(e, t);
  }, this.setUserInfo = function (e) {
    i().v("setUserInfo: %s", e), ce().setUserInfo(e);
  }, this.setAnonymousid = function (e) {
    i().v("setAnonymousId: %s", e), y().setAnonymousid(e), se().send();
  }, this.setAppVersion = function (e) {
    e && "string" != typeof e ? i().w("setAppVersion方法只接受字符串类型参数") : U.instance().setAppVersion(e);
  }, this.setAlipayUserid = function (e) {
    e && "string" != typeof e ? i().w("setAlipayUserid方法只接受字符串类型参数") : (i().v("setAlipayUserid: %s", e), y().setAlipayUserid(e));
  }, this.setDeviceId = function (e) {
    if ("string" == typeof e) return y().setDeviceId(e), e;
  }, this.setSuperProperty = function (e) {
    if (e && "string" != typeof e) i().w("超级属性只支持字符串类型");else {
      var t = this;
      U.instance().getSuperProperty() !== e && (U.instance().setSuperProperty(e), t.pause(function () {
        t.resume();
      }));
    }
  }, this.trackEvent = function (t, n) {
    if (e && (i().v("event: ", t, n), function (e, t) {
      if (!e || "string" != typeof e) return i().e('please check trackEvent id. id should be "string" and not null'), !1;
      var o = ["id", "ts", "du"],
        n = {};
      if (o.forEach(function (e) {
        n[e] = 1;
      }), n[e]) return i().e("eventId不能与以下保留字冲突: " + o.join(",")), !1;
      if (e.length > h.MAX_EVENTID_LENGTH) return i().e("The maximum length of event id shall not exceed " + h.MAX_EVENTID_LENGTH), !1;
      if (t && ("object" != (typeof t === "undefined" ? "undefined" : typeof t) || Array.isArray(t)) && "string" != typeof t) return i().e("please check trackEvent properties. properties should be string or object(not include Array)"), !1;
      if ("object" == (typeof t === "undefined" ? "undefined" : typeof t)) {
        var r = 0;
        for (var a in t) {
          if ({}.hasOwnProperty.call(t, a)) {
            if (a.length > h.MAX_PROPERTY_KEY_LENGTH) return i().e("The maximum length of property key shall not exceed " + h.MAX_PROPERTY_KEY_LENGTH), !1;
            if (r >= h.MAX_PROPERTY_KEYS_COUNT) return i().e("The maximum count of properties shall not exceed " + h.MAX_PROPERTY_KEYS_COUNT), !1;
            if (n[a]) return i().e("属性中的key不能与以下保留字冲突: " + o.join(",")), !1;
            r += 1;
          }
        }
      }
      return !0;
    }(t, n))) {
      var r = new le(t, n);
      w().addEvent(r);
      var a = !!Y(),
        s = a ? 0 : h.EVENT_SEND_DEFAULT_INTERVAL,
        c = Date.now();
      ("number" != typeof o || "number" != typeof s || o <= 0 || c - o > s) && (o = c, se().send(O, {
        noCache: a
      }, function () {}));
    }
  }, this.trackShare = function (t) {
    if (e) try {
      u.getSdkType().indexOf("game") > -1 ? (t = C().add(t, !0), i().v("shareQuery: ", t)) : (t = C().add(t, !1), i().v("sharePath: ", t.path));
    } catch (e) {
      i().v("shareAppMessage: ", e);
    }
    return t;
  }, this.trackPageStart = function (t) {
    e && v().addPageStart(t);
  }, this.trackPageEnd = function (t) {
    e && v().addPageEnd(t);
  }, this.onShareAppMessage = function (e) {
    var t = this;
    u.onShareAppMessage(function () {
      return t.trackShare(e());
    });
  }, this.shareAppMessage = function (e) {
    this.trackShare(e), u.shareAppMessage(e);
  };
}
var fe = [];
function de() {}
de.prototype = {
  createMethod: function createMethod(e, t, o) {
    try {
      e[t] = o && o[t] ? function () {
        return o[t].apply(o, arguments);
      } : function () {
        fe.push([t, [].slice.call(arguments)]);
      };
    } catch (e) {
      i().v("create method errror: ", e);
    }
  },
  installApi: function installApi(e, t) {
    try {
      var o,
        n,
        r = "resume,pause,trackEvent,trackPageStart,trackPageEnd,trackShare,setUserid,setOpenid,setUnionid,onShareAppMessage,shareAppMessage,setUserInfo".split(",");
      for (o = 0, n = r.length; o < n; o++) {
        this.createMethod(e, r[o], t);
      }
      if (t) for (o = 0, n = fe.length; o < n; o++) {
        var a = fe[o];
        try {
          t[a[0]].apply(t, a[1]);
        } catch (e) {
          i().v("impl[v[0]].apply error: ", a[0], e);
        }
      }
    } catch (e) {
      i().v("install api errror: ", e);
    }
  }
};
var pe = [h.ENDPOINT, h.ENDPOINTB];
function he(e, t) {
  var o, n;
  if (0 === e || 1 === e && t ? o = h.ENDPOINT : 2 === e && t ? o = h.ENDPOINTB : t && (o = pe[e]), e >= pe.length || t) return t && (n = o, h.ENDPOINT = n), t && i().v("命中可用服务", o), !t && i().tip_w("未命中可用服务"), !1;
  u.request({
    url: h.ENDPOINT + "/uminiprogram_logs/ckdh",
    success: function success(t) {
      200 === (t.code || t.status || t.statusCode) && t.data && 200 === t.data.code ? he(e + 1, !0) : he(e + 1, !1);
    },
    fail: function fail() {
      he(e + 1, !1);
    }
  });
}
var _e = function _e(e) {
    h.ENDPOINTB && setTimeout(function () {
      he(0, !1);
    }, e);
  },
  ge = new de(),
  me = {
    _inited: !1,
    _log: i(),
    preinit: function preinit(e) {
      if (e && "object" == (typeof e === "undefined" ? "undefined" : typeof e)) for (var t in e) {
        h[t] = e[t];
      }
      return h;
    },
    use: function use(e, t) {
      return e && _.isFunction(e.install) ? e.install(me, t) : _.isFunction(e) && e(me, t), me;
    },
    messager: s,
    init: function init(e) {
      if (this._inited) i().v("已经实例过，请避免重复初始化");else if (e) {
        if (e.appKey) {
          "boolean" != typeof e.useOpenid && (e.useOpenid = !0), r().set(e), i().setDebug(e.debug), this._inited = !0;
          var t = this;
          s.emit(s.messageType.CONFIG_LOADED, e);
          try {
            var o = new ue();
            if (i().v("成功创建Lib对象"), !u.getContext()) return;
            o.init(function () {
              i().v("Lib对象初始化成功"), ge.installApi(t, o), i().v("安装Lib接口成功"), s.emit(s.messageType.UMA_LIB_INITED, e);
            }), _e(3e3);
          } catch (e) {
            i().w("创建Lib对象异常: " + e);
          }
        } else i().err("请确保传入正确的appkey");
      } else i().err("请正确设置相关信息！");
    }
  };
try {
  ge.installApi(me, null);
} catch (n) {
  i().w("uma赋值异常: ", n);
}
var Ae = "2.7.2-beta.17928427",
  ye = "none",
  ve = {},
  Ee = Array.isArray;
ve.isArray = Ee || function (e) {
  return "[object Array]" === toString.call(e);
}, ve.isObject = function (e) {
  return e === Object(e) && !ve.isArray(e);
}, ve.isEmptyObject = function (e) {
  if (ve.isObject(e)) {
    for (var t in e) {
      if (hasOwnProperty.call(e, t)) return !1;
    }
    return !0;
  }
  return !1;
}, ve.isUndefined = function (e) {
  return void 0 === e;
}, ve.isString = function (e) {
  return "[object String]" === toString.call(e);
}, ve.isDate = function (e) {
  return "[object Date]" === toString.call(e);
}, ve.isNumber = function (e) {
  return "[object Number]" === toString.call(e);
}, ve.each = function (e, t, o) {
  if (null != e) {
    var n = {},
      i = Array.prototype.forEach;
    if (i && e.forEach === i) e.forEach(t, o);else if (e.length === +e.length) {
      for (var r = 0, a = e.length; r < a; r++) {
        if (r in e && t.call(o, e[r], r, e) === n) return;
      }
    } else for (var s in e) {
      if (hasOwnProperty.call(e, s) && t.call(o, e[s], s, e) === n) return;
    }
  }
}, ve.buildQuery = function (e, t) {
  var o,
    n,
    i = [];
  return void 0 === t && (t = "&"), ve.each(e, function (e, t) {
    o = encodeURIComponent(e.toString()), n = encodeURIComponent(t), i[i.length] = n + "=" + o;
  }), i.join(t);
}, ve.JSONDecode = function (e) {
  if (e) {
    try {
      return JSON.parse(e);
    } catch (e) {
      console.error("JSONDecode error", e);
    }
    return null;
  }
}, ve.JSONEncode = function (e) {
  try {
    return JSON.stringify(e);
  } catch (e) {
    console.error("JSONEncode error", e);
  }
};
var Ce = Object.create(null);
function Ie(e) {
  i().v("开始构建 fetch body"), u.getSystemInfo(function (t) {
    u.getNetworkInfo(function (o) {
      var n = (o = o || {}).networkType;
      n = n === ye ? "unknown" : n.toUpperCase(), Ce.access = n, function (e, t) {
        var o = e.brand || "";
        if (Ce.deviceType = "Phone", Ce.sdkVersion = Ae, Ce.appkey = r().appKey(), Ce.sdkType = u.getSdkType(), Ce.umid = y().getId(), e) {
          Ce.language = e.language || "", Ce.os = e.OS, Ce.osVersion = e.OSVersion, Ce.deviceName = e.deviceName, Ce.platformVersion = e.platformVersion, Ce.platformSdkVersion = e.platformSDKVersion, Ce.deviceBrand = o;
          var n = e.resolution.split("*");
          ve.isArray(n) && (Ce.resolutionHeight = Number(n[0]), Ce.resolutionWidth = Number(n[1]));
        }
        !function (e) {
          e && (Ce.installTime = e.install_datetime && Date.parse(e.install_datetime), Ce.scene = e.install_scene, Ce.channel = e.install_channel, Ce.campaign = e.install_campaign);
        }(ie.getImpObj()), t && t(Ce);
      }(t, e);
    });
  });
}
var Ne = Object.create(null),
  Se = null,
  we = !1,
  Te = {
    minFetchIntervalSeconds: 43200
  };
function Le(e) {
  e && ve.each(e, function (e) {
    Ne[e.k] = e;
  });
}
function Re() {
  var e = this;
  this.STORAGE_NAME = null, s.once(s.messageType.CONFIG_LOADED, function (t) {
    i().v("云配初始化开始..."), e.init(t);
  });
}
Re.prototype = {
  setDefaultValues: function setDefaultValues(e) {
    we && ve.isObject(e) && ve.each(e, function (e, t) {
      Ne[t] && Ne[t].v || (Ne[t] = {
        v: e
      });
    });
  },
  getValue: function getValue(e) {
    i().v("从配置项中读取 value, 当前配置为: ", Ne), i().v("待读取的 key : ", e);
    try {
      if (!we) return;
      var t = Ne[e] || {};
      return i().v("读取相应配置ing..., 结果为: ", t), ve.isNumber(t.e) && ve.isNumber(t.g) && (i().v("读取到相应配置, 开始数据上报..."), function (e) {
        var t = {
          appkey: r().appKey(),
          sdkType: u.getSdkType(),
          expId: e && e.e,
          groupId: e && e.g,
          clientTs: Date.now(),
          key: e && e.k,
          value: e && e.v,
          umid: y().getId()
        };
        try {
          u.request({
            url: "https://pslog.umeng.com/mini_ablog",
            method: "POST",
            data: [t],
            success: function success(e) {
              e && 200 === e.statusCode ? i().v("上传数据成功", t) : i().w("ablog 请求成功, 返回结果异常 ", e);
            },
            fail: function fail(e) {
              i().w("ablog 请求数据错误 ", t, e);
            }
          });
        } catch (e) {
          i().w("urequest 调用错误", e);
        }
      }(t)), t.v;
    } catch (r) {
      i().w("getValue error, key: ", e);
    }
  },
  active: function active(e) {
    try {
      if (!we) return;
      var t, o;
      e && e.params && (t = e.params), e && e.callback && (o = e.callback), i().v("激活配置项: ", t), t ? (i().v("本地已缓存的配置项: ", Ne), Le(t), i().v("合并后的配置项: ", Ne), o && o(Ne), i().v("active 结束")) : (i().v("配置项为空!! 读取本地配置..."), u.getStorage(this.STORAGE_NAME, function (e) {
        e ? (Le((e = ve.JSONDecode(e) || {}).params), i().v("当前本地配置项为: ", Ne), o && o(Ne), i().v("active 结束")) : i().v("当前本地配置项为空, 退出激活");
      }));
    } catch (e) {
      i().w("SDK active 错误", e);
    }
  },
  init: function init(e) {
    e.appKey && (Se = e.appKey, this.STORAGE_NAME = "um_remote_config_{{" + Se + "}}"), Se ? we ? i().w("SDK 已经初始化, 请避免重复初始化") : (we = !0, this.setOptions(e), this.active()) : i().err("请检查您的小程序 appKey, appKey 不能为空");
  },
  setOptions: function setOptions(e) {
    if (ve.isObject(e)) {
      var t = e.minFetchIntervalSeconds;
      ve.isNumber(t) && (Te.minFetchIntervalSeconds = Math.max(t, 5));
    }
  },
  fetch: function fetch(e) {
    if (we && this.STORAGE_NAME) {
      var t, o;
      e && e.active && (t = e.active), e && e.callback && (o = e.callback);
      var n = this;
      u.getStorage(this.STORAGE_NAME, function (e) {
        i().v("开始读缓存 data is ", e), (e = ve.JSONDecode(e) || {}).params && e.ts && Date.now() - e.ts < 1e3 * Te.minFetchIntervalSeconds ? (i().v("缓存数据存在, 并且本次触发时间距离上次fetch触发时间未超过 fetch 时间间隔, 无需 fetch"), o && o(e.params)) : Ie(function (e) {
          i().v("缓存数据不存在, 构建 fetch body :", e);
          try {
            u.request({
              url: "https://ucc.umeng.com/v1/mini/fetch",
              method: "POST",
              data: e,
              success: function success(e) {
                if (e && 200 === e.statusCode && e.data && e.data.cc) {
                  i().v("fetch 请求成功, 响应数据: ", e.data);
                  var r = Object.create(null);
                  ve.each(e.data.cc, function (e) {
                    r[e.k] = e;
                  });
                  var a = {
                    ts: Date.now(),
                    params: r
                  };
                  i().v("开始缓存 fetch 请求的云配置结果..."), u.setStorage(n.STORAGE_NAME, ve.JSONEncode(a), function (e) {
                    i().v("缓存云配置成功, 缓存数据为: ", a), i().v("缓存云配置成功, 成功消息为: ", e), i().v("云配拉取数据是否自动激活: ", t), e && t && (i().v("激活云配置..."), n.active({
                      params: r,
                      callback: o
                    }));
                  });
                } else i().w("fetch 请求成功,返回结果异常 ", e.data), o && o();
              },
              fail: function fail(t) {
                i().w("fetch请求数据错误 ", e, t), o && o();
              }
            });
          } catch (e) {
            i().w("urequest调用错误", e);
          }
        });
      });
    }
  }
};
var be = {
    install: function install(e) {
      return e.rc || (e.rc = new Re()), e.messager.once(e.messager.messageType.CONFIG_LOADED, function () {
        e._log.v("plugin rc installed");
      }), e.rc;
    }
  },
  Me = "_um",
  Oe = "revenue",
  Pe = "stage",
  Ue = "level",
  De = "running",
  ke = "end",
  Fe = "init",
  Ge = "set",
  xe = [Me, Pe, "start"].join(".");
function Be(e) {
  var t = {};
  for (var o in e) {
    var n = e[o];
    if ("object" == (typeof n === "undefined" ? "undefined" : typeof n)) for (var i in n) {
      t[o + "." + i] = n[i];
    } else t[o] = n;
  }
  return t;
}
var je = {
    install: function install(e) {
      e.revenue = function (t) {
        e.trackEvent([Me, Oe, t.group].join("."), Be(t));
      };
      var t = 0;
      return e.stage = {
        onStart: function onStart(o) {
          t = Date.now(), e.trackEvent(xe, Be(o));
        },
        onEnd: function onEnd(o) {
          "number" != typeof o._um_sdu && (o._um_sdu = 0 !== t ? Date.now() - t : 0), e.trackEvent([Me, Pe, ke, o.event].join("."), Be(o));
        },
        onRunning: function onRunning(t) {
          e.trackEvent([Me, Pe, De, t.event].join("."), Be(t));
        }
      }, e.level = {
        onInitLevel: function onInitLevel(t) {
          e.trackEvent([Me, Ue, Fe].join("."), Be(t));
        },
        onSetLevel: function onSetLevel(t) {
          e.trackEvent([Me, Ue, Ge].join("."), Be(t));
        }
      }, e.messager.once(e.messager.messageType.CONFIG_LOADED, function () {
        e._log.v("plugin game-ext installed");
      }), e;
    }
  },
  Ve = u.getContext();
void 0 !== Ve && (Ve.onShow(function (e) {
  var t;
  i().v("game onShow: ", e), t = e.query, E = t, me.resume(e, !0);
}), Ve.onHide(function () {
  i().v("game onHide"), me.pause();
}));
var He = me.init;
me.init = function (e) {
  e && e.useOpenid && (i().tip_w(i().repeat("!")), i().tip_w("您选择了使用openid进行统计，请确保使用setOpenid回传openid或通过设置autoGetOpenid为true，并在友盟后台设置secret由友盟帮您获取"), i().tip_w(i().repeat("!"))), me.resume({}), He.call(me, e);
}, me.use(be), me.use(je), Ve && (Ve.uma = me);
var Ye = me;
o["default"] = Ye, t.exports = o["default"];

cc._RF.pop();