var e = require;
var t = module;
cc.Class({
    extends: cc.Component,
    properties: {safeTime: {default: 1, tooltip: "按钮保护时间，指定间隔内只能点击一次."}},
    start: function start() {
        var e = this,
            t = e.getComponent(cc.Button);
        t &&
            ((e.clickEvents = t.clickEvents),
            e.node.on(
                "click",
                function () {
                    (t.clickEvents = []),
                        e.scheduleOnce(function () {
                            t.clickEvents = e.clickEvents;
                        }, e.safeTime);
                },
                e
            ));
    }
});
