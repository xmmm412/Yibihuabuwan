var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = (function () {
    function e(e) {
        (this._count = e.count),
            (this._prefab = e.prefab),
            (this._callback = e.callback || function () {}),
            (this._target = e.target),
            this.init();
    }
    return (
        (e.prototype.init = function () {
            this.pool = new cc.NodePool();
            for (var e = 0; e < this._count; e++) {
                var t = cc.instantiate(this._prefab);
                this.pool.put(t);
            }
            this._target && this._callback.call(this._target);
        }),
        (e.prototype.getItem = function () {
            return this.pool.size() > 0 ? this.pool.get() : cc.instantiate(this._prefab);
        }),
        (e.prototype.putItem = function (e) {
            this.pool.put(e);
        }),
        (e.prototype.putItems = function (e) {
            for (var t = e.length - 1; t >= 0; t--) {
                this.putItem(e[t]);
            }
        }),
        (e.prototype.clear = function () {
            this.pool.clear();
        }),
        e
    );
})();
o.default = n;
