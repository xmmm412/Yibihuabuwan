var e = require;
var t = module;
var o = {
    screenshotNative: function screenshotNative(e, t) {
        void 0 === t && (t = null);
        var o = cc.director.getWinSize(),
            n = new cc.RenderTexture();
        n.initWithSize(Math.floor(o.width), Math.floor(o.height), 5),
            n.begin(),
            cc.director.getRunningScene().visit(),
            n.end(),
            n.setFlipY(!0);
        var i = n.getSprite().getSpriteFrame();
        t && (i = this._cutPicture(i, t)), "function" == typeof e && e(i);
    },
    screenshotWebGL: function screenshotWebGL(e, t) {
        var o = this;
        void 0 === t && (t = null),
            cc.director.on(cc.Director.EVENT_AFTER_DRAW, function () {
                var n = document.getElementById("Canvas").toDataURL("imagea/png");
                cc.director.off(cc.Director.EVENT_AFTER_DRAW),
                    o._base64ToSpriteFrame(n, function (n) {
                        n && (n.setFlipY(!0), t && (n = o._cutPicture(n, t)), "function" == typeof e && e(n));
                    });
            });
    },
    screenshotCanvas: function screenshotCanvas(e, t) {
        var o = this;
        void 0 === t && (t = null);
        var n = document.getElementById("Canvas").toDataURL("imagea/png");
        this._base64ToSpriteFrame(n, function (n) {
            n && (t && (n = o._cutPicture(n, t)), "function" == typeof e && e(node));
        });
    },
    saveNative: function saveNative(e, t) {
        void 0 === t && (t = "screenShot.png");
        var o = jsb.fileUtils.getWritablePath() + t;
        jsb.fileUtils.isFileExist(o) && jsb.fileUtils.removeFile(o),
            e.getTexture().saveToFile(t, cc.IMAGE_FORMAT_PNG, !0, function () {});
    },
    _cutPicture: function _cutPicture(e, t) {
        var o;
        return (
            e instanceof cc.SpriteFrame ? (o = e) : e instanceof cc.Texture2D && (o = new cc.SpriteFrame(texture)),
            o ? (o.setRect(t), o) : null
        );
    },
    _base64ToSpriteFrame: function _base64ToSpriteFrame(e, t) {
        void 0 === t && (t = null);
        var o = new Image();
        (o.src = e),
            (o.onload = function () {
                var e = new cc.Texture2D();
                e.initWithElement(o), e.handleLoadedTexture();
                var n = new cc.SpriteFrame(e);
                "function" == typeof t && t(n);
            });
    }
};
t.exports = o;
