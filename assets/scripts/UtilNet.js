var e = require;
var t = module;
var o = {URL_DOMAIN: "https://gway.leyungame.com/"};
(o.HttpUtil = {
    quest: function quest(e, t) {
        var o = e.url,
            n = e.method,
            i = e.data,
            r = e.timeout || 0,
            a = new XMLHttpRequest(),
            s = {};
        (s.xhr = a), r > 0 && (a.timeout = r);
        var c = new Date().getTime();
        if (
            (cc.sys.platform == cc.sys.MACOS ||
                cc.sys.platform == cc.sys.IPHONE ||
                cc.sys.platform == cc.sys.IPAD ||
                (a.withCredentials = !0),
            console.log("进入post 33333333333............", i),
            (a.onreadystatechange = function () {
                if (
                    4 == a.readyState &&
                    ((s.status = a.status),
                    (s.status_message = a.statusText),
                    a.status >= 200 && a.status < 400 && (s.body = a.responseText),
                    t)
                ) {
                    var e = new Date().getTime();
                    (s.duration = e - c), "function" == typeof t && t(s), (t = null);
                }
            }),
            a.open(n, o, e.async),
            a.setRequestHeader("Content-Type", "application/json;charset=UTF-8"),
            e.cookie && e.cookie.length > 0 && a.setRequestHeader("cookie", e.cookie),
            "object" == (typeof i === "undefined" ? "undefined" : typeof i))
        )
            try {
                i = JSON.stringify(i);
            } catch (l) {}
        a.send(i),
            (a.ontimeout = function () {
                if (((s.status = a.status), (s.status_message = a.statusText), t)) {
                    var e = new Date().getTime();
                    (s.duration = e - c), "function" == typeof t && t(s), (t = null);
                }
                console.log("%c连%c接%c超%c时", "color:red", "color:orange", "color:purple", "color:green");
            });
    },
    get: function get(e, t, o) {
        var n = {timeout: 1e4, async: !0};
        "object" == (typeof e === "undefined" ? "undefined" : typeof e)
            ? Object.assign(n, e)
            : "string" == typeof e && (n.url = e),
            (n.method = "get"),
            (n.cookie = t),
            this.quest(n, o);
    },
    post: function post(e, t, o, n) {
        var i = {timeout: 1e4, async: !0};
        "object" == (typeof e === "undefined" ? "undefined" : typeof e)
            ? Object.assign(i, e)
            : "string" == typeof e && (i.url = e),
            (i.method = "post"),
            (i.data = t),
            (i.cookie = o),
            console.log("进入post 22222222222............"),
            this.quest(i, n);
    },
    getQueryString: function getQueryString(e, t) {
        try {
            var o = new RegExp("(^|&)" + t + "=([^&]*)(&|$)", "i"),
                n = e.substr(1).match(o);
            if (n) return unescape(n[2]);
        } catch (i) {}
        return null;
    },
    getQueryInt: function getQueryInt(e, t) {
        try {
            var o = Number.parseInt(this.getQueryString(e, t));
            if (isNaN(o)) return null;
        } catch (n) {}
        return null;
    }
}),
    (o.HttpResponseParse = function (e) {
        var t = {code: -1};
        (t.http_status = e.status), (t.http_status_message = e.status_message), (t.duration = e.duration);
        try {
            var o = JSON.parse(e.body);
            (t.code = o.code), (t.data = o.data);
        } catch (n) {
            console.log(n);
        }
        return t;
    }),
    (o.createHttp = {
        get: function get(e, t) {
            var n = this;
            o.HttpUtil.get(e, this.cookie, function (e) {
                t && ((n.cookie = e.xhr.getResponseHeader("Set-Cookie")), t(o.HttpResponseParse(e)));
            });
        },
        post: function post(e, t, n) {
            var i = this;
            console.log("进入post............"),
                o.HttpUtil.post(e, t, this.cookie, function (e) {
                    n && ((i.cookie = e.xhr.getResponseHeader("Set-Cookie")), n(o.HttpResponseParse(e)));
                });
        }
    }),
    (t.exports = o);
