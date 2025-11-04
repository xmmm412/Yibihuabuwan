var e = require;
var t = module;
function o(e) {
    (this.x = this.y = 0), (this.state = []);
    for (var t = 0; t < 256; t++) {
        this.state.push(t);
    }
    var o = 0;
    for (t = 0; t < 256; t++) {
        (o = (o + this.state[t] + e[t % e.length]) & 255), this.swap(t, o);
    }
}
(o.prototype.swap = function (e, t) {
    var o = this.state[e];
    (this.state[e] = this.state[t]), (this.state[t] = o);
}),
    (o.prototype.nextByte = function () {
        (this.x = (this.x + 1) & 255), (this.y = (this.y + this.state[this.x]) & 255), this.swap(this.x, this.y);
        var e = (this.state[this.x] + this.state[this.y]) & 255;
        return this.state[e];
    }),
    (o.prototype.nextLong = function () {
        return (
            this.nextByte() + (this.nextByte() << 8) + (this.nextByte() << 16) + ((this.nextByte() << 24) & 4294967295)
        );
    }),
    (t.exports = o);
