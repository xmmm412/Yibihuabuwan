var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e() {}
    return (
        (e.getRelativePosition = function (e, t) {
            var o = (e.getParent() || e).convertToWorldSpaceAR(e.getPosition());
            return t.convertToNodeSpaceAR(o);
        }),
        (e.isPosOnNodeRect = function (e, t) {
            return t.getBoundingBoxToWorld().contains(e);
        }),
        (e.areNodesOverlap = function (e, t, o) {
            void 0 === o && (o = !1);
            var n = t.getBoundingBoxToWorld(),
                i = e.getBoundingBoxToWorld();
            return o ? n.containsRect(i) : n.intersects(i);
        }),
        e
    );
})();
o.default = n;
