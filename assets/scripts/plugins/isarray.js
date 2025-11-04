var e = require;
var t = module;
var o = {}.toString;
t.exports =
    Array.isArray ||
    function (e) {
        return "[object Array]" == o.call(e);
    };
