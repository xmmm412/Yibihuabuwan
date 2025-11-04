var e = require;
var t = module;
var o = cc.Class({
    extends: cc.PhysicsCollider,
    editor: { requireComponent: cc.RigidBody },
    properties: { lineWidth: 10, points: [cc.Vec2] },
    _createShape: function _createShape() {
        for (var e = [], t = this.points, o = (this.offset, 0); o < t.length - 1; o++) {
            var n = t[o],
                i = t[o + 1];
            if (n.equals(i)) cc.log("posBegin,posEnd", n, i);
            else {
                var r = n.sub(i).mag(),
                    a = Math.atan2(i.y - n.y, i.x - n.x) - Math.PI / 2,
                    s = n.add(i).mul(0.5),
                    c = new b2.PolygonShape();
                c && (c.SetAsBox(this.lineWidth / 2 / 32, r / 2 / 32, new b2.Vec2(s.x / 32, s.y / 32), a), e.push(c));
            }
        }
        return e;
    }
});
t.exports = o;