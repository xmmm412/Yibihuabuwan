var e = require;
var t = module;
var o = exports;
var n;
Object.defineProperty(o, "__esModule", {value: !0}),
    (o.READ_FILE_TYPE = void 0),
    (function (e) {
        (e[(e.DATA_URL = 0)] = "DATA_URL"),
            (e[(e.TEXT = 1)] = "TEXT"),
            (e[(e.BINARY = 2)] = "BINARY"),
            (e[(e.ARRAYBUFFER = 3)] = "ARRAYBUFFER");
    })((n = o.READ_FILE_TYPE || (o.READ_FILE_TYPE = {})));
var i = (function () {
    function e() {}
    return (
        (e.getInstance = function () {
            return e.instance || (e.instance = new e()), e.instance;
        }),
        (e.prototype.openLocalFile = function (e, t) {
            var o = document.getElementById("file_input");
            o ||
                (((o = document.createElement("input")).id = "file_input"),
                o.setAttribute("id", "file_input"),
                o.setAttribute("type", "file"),
                o.setAttribute("class", "fileToUpload"),
                (o.style.opacity = "0"),
                (o.style.position = "absolute"),
                o.setAttribute("left", "-999px"),
                document.body.appendChild(o)),
                (e = e || ".*"),
                o.setAttribute("accept", e),
                (o.onchange = function () {
                    var e = o.files;
                    if (e && e.length > 0) {
                        var n = e[0];
                        t && t(n);
                    }
                }),
                o.click();
        }),
        (e.prototype.readLocalFile = function (e, t, o) {
            var i = new FileReader();
            switch (
                ((i.onload = function () {
                    o && (i.readyState == FileReader.DONE ? o(i.result) : o(null));
                }),
                t)
            ) {
                case n.DATA_URL:
                    i.readAsDataURL(e);
                    break;
                case n.TEXT:
                    i.readAsText(e);
                    break;
                case n.BINARY:
                    i.readAsBinaryString(e);
                    break;
                case n.ARRAYBUFFER:
                    i.readAsArrayBuffer(e);
            }
        }),
        (e.prototype.saveForBrowser = function (e, t) {
            if (cc.sys.isBrowser) {
                console.log("浏览器");
                var o = new Blob([e], {type: "application/json"}),
                    n = document.createElement("a");
                (n.download = t),
                    (n.innerHTML = "Download File"),
                    null != window.webkitURL
                        ? (n.href = window.webkitURL.createObjectURL(o))
                        : ((n.href = window.URL.createObjectURL(o)),
                          (n.style.display = "none"),
                          document.body.appendChild(n)),
                    n.click();
            }
        }),
        e
    );
})();
o.default = i;
