var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.NodePoolUtils = void 0);
var n = (function () {
    function e() {}
    return (
        (e.initNodePool = function (e, t, o) {
            if ((void 0 === o && (o = null), !this.NodePools[t])) {
                var n = new cc.NodePool();
                (this.NodePools[t] = n), (this.PrefabPools[t] = e), "function" == typeof o && o(), this.fillPool(t);
            }
        }),
        (e.initNodePoolPrefab = function (e, t) {
            (this.PrefabPools[t] = e), this.fillPool(t);
        }),
        (e.fillPool = function (e) {
            var t = cc.instantiate(this.PrefabPools[e]);
            this.NodePools[e].put(t);
        }),
        (e.getNode = function (e) {
            var t = this.NodePools[e];
            if (t) return t.size() <= 0 && this.fillPool(e), t.get();
            console.log("还没有该对象池!");
        }),
        (e.recycleNode = function (e, t) {
            t.parent && t.removeFromParent();
            var o = this.NodePools[e];
            o ? o.put(t) : console.log("还没有该对象池!");
        }),
        (e.recycleAllNode = function (e, t) {
            var o = this.NodePools[e];
            if (o)
                for (var n = t.length, i = 0; i < n; i++) {
                    o.put(t[0]);
                }
            else console.log("还没有该对象池!");
        }),
        (e.clearNodePool = function () {}),
        (e.NodePools = {}),
        (e.PrefabPools = {}),
        e
    );
})();
o.NodePoolUtils = n;
