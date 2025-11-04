var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.log = function (e, t) {
            t
                ? console.log(
                      "%c " + e + " %c " + t + " ",
                      "background: #35495E;padding: 1px;border-radius: 2px 0 0 2px;color: #fff;",
                      "background: #409EFF;padding: 1px;border-radius: 0 2px 2px 0;color: #fff;"
                  )
                : console.log(
                      "%c " + e + " ",
                      "background: #409EFF;padding: 1px;border-radius: 0 2px 2px 0;color: #fff;"
                  );
        }),
        (e.showDynamicAtlas = function (e) {
            return void 0 === e && (e = !0), cc.dynamicAtlasManager.showDebug(e);
        }),
        (e.showStats = function (e) {
            void 0 === e && (e = !0), cc.debug.setDisplayStats(e);
        }),
        (e.setStatsColor = function (e, t) {
            void 0 === e && (e = cc.Color.WHITE), void 0 === t && (t = cc.color(0, 0, 0, 150));
            var o = cc.find("PROFILER-NODE");
            if (!o) return cc.warn("未找到统计面板节点！");
            o.children.forEach(function (t) {
                return (t.color = e);
            });
            var n = o.getChildByName("BACKGROUND");
            n ||
                ((n = new cc.Node("BACKGROUND")),
                o.addChild(n, cc.macro.MIN_ZINDEX),
                n.setContentSize(o.getBoundingBoxToWorld()),
                n.setPosition(0, 0));
            var i = n.getComponent(cc.Graphics) || n.addComponent(cc.Graphics);
            i.clear(), i.rect(-5, 12.5, n.width + 10, n.height - 10), (i.fillColor = t), i.fill();
        }),
        (e.getDrawCalls = function () {
            return cc.renderer.drawCalls;
        }),
        e
    );
})();
(o.default = n), window.eazax && (window.eazax.debug = n);
