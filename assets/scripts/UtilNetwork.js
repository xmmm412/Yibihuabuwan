var e = require;
var t = module;
var o = {
    STATUS: {TIME_OUT: -1, NET_ERROR: -2},
    createHttpReq: function createHttpReq(e, t) {
        var n = new XMLHttpRequest();
        n.open("GET", e, !0),
            n.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"),
            (n._requesturl = e),
            (n._callBack = t),
            (n._timeOut = !1);
        var i = new Date().getTime();
        (n._timer = setTimeout(function () {
            (n._timeOut = !0), n.abort(), n._quitxhr();
        }, 8e3)),
            (n._quitxhr = function () {
                clearTimeout(n._timer);
            }),
            (n.onreadystatechange = function () {
                if ((n._quitxhr(), n._timeOut))
                    n._callBack && "function" == typeof n._callBack && n._callBack({code: o.STATUS.TIME_OUT});
                else if (
                    (console.log(
                        "UtilNetwork - createHttpReq - ",
                        n._requesturl,
                        "res(" + n.readyState + "):" + n.status
                    ),
                    4 === n.readyState && n.status >= 200 && n.status < 300)
                ) {
                    var e = new Date().getTime() - i;
                    console.log("UtilNetwork - http请求响应时间间隔(ms) _newdate:" + e, n.readyState),
                        "function" == typeof n._callBack && n._callBack(n.responseText);
                }
            }),
            (n.onerror = function () {
                n._callBack && n._callBack({code: o.STATUS.NET_ERROR}), n._quitxhr();
            }),
            n.send();
    }
};
t.exports = o;
