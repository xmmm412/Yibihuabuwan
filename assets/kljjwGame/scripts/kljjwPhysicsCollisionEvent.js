var e = require;
var t = module;
var n = cc.Enum({
        FLOOR: "floor",
        GEAR: "gear",
        POTHOOK: "pothook",
        STON: "ston",
        LADDER: "ladder",
        CLAW: "claw",
        CAP: "cap",
        CIRCLE: "circle",
        PLUG: "plug",
        TNT: "TNT",
        MANHEAD: "manHead",
        MANBODY: "manBody",
        THORN: "thorn",
        FIRE: "fire",
        BALLOON: "balloon",
        BOX: "box",
        BALL: "ball",
        WATER: "water",
        SHOVEL: "shovel",
        INDEPENDENT: "independent",
        PURPLECIRCLE: "purpleCircle"
    }),
    i = e("kljjwPhysicsCollisionFunction");
cc.Class({
    extends: cc.Component,
    properties: {},
    onLoad: function onLoad() {
        var e = cc.find("Canvas");
        this.mSpEffectManager = e.getComponent("kljjwSpEffectManager");
    },
    start: function start() {},
    onBeginContact: function onBeginContact(e, t, o) {
        var a = t.node,
            s = o.node,
            c = a.group,
            r = s.group,
            h = a.getComponent(cc.RigidBody),
            l = s.getComponent(cc.RigidBody),
            d = {effectManager: this.mSpEffectManager};
        if (c != n.POTHOOK || (r != n.STON && r != n.BOX)) {
            if (c == n.POTHOOK && r == n.PLUG);
            else if (c == n.LADDER && r == n.GEAR) {
                var m = e.getWorldManifold(),
                    p = h.getLinearVelocityFromWorldPoint(m.points[0]),
                    j = l.getLinearVelocityFromWorldPoint(m.points[0]),
                    u = p.sub(j);
                i.LADDER_GEAR_Begin(a, s, u);
            } else
                c == n.CLAW && r == n.CAP
                    ? i.CLAW_CAP_Begin(a, s)
                    : c != n.CLAW || (r != n.STON && r != n.PLUG)
                    ? c == n.CLAW && r == n.CIRCLE
                        ? i.CLAW_CIRCLE_Begin(a, s)
                        : c != n.TNT || (r != n.MANBODY && r != n.MANHEAD)
                        ? c == n.TNT && r == n.STON
                            ? i.TNT_STON_Begin(a, s, d)
                            : (c != n.THORN || (r != n.MANBODY && r != n.MANHEAD)) &&
                              (c != n.FIRE || (r != n.MANBODY && r != n.MANHEAD))
                            ? (c != n.THORN && c != n.FIRE) || r != n.BALLOON
                                ? c != n.BOX || (r != n.MANBODY && r != n.MANHEAD)
                                    ? c == n.BALL && r == n.BOX
                                        ? i.BALL_BOX_Begin(a, s, d)
                                        : c == n.TNT && r == n.BOX
                                        ? i.TNT_BOX_Begin(a, s, d)
                                        : c == n.FIRE && r == n.WATER
                                        ? i.FIRE_WATER_Begin(a, s)
                                        : c == n.SHOVEL && r == n.INDEPENDENT
                                        ? i.SHOVEL_INDEPENDENT_Begin(a, s, d)
                                        : c == n.BALL && r == n.PURPLECIRCLE && i.BALL_PURPLECIRCLE_Begin(a, s, d)
                                    : i.BOX_MAN_Begin(a, s, d)
                                : i.THORN_BALLOON_Begin(a, s, d)
                            : i.THORN_MAN_Begin(a, s)
                        : i.TNT_MAN_Begin(a, s)
                    : i.CLAW_STON_Begin(a, s);
        } else i.POTHOOK_STON(a, s);
    },
    onEndContact: function onEndContact() {},
    onPreSolve: function onPreSolve() {},
    onPostSolve: function onPostSolve() {}
});
