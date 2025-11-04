var e = require;
var t = module;
var n = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    i = e("Core").Core,
    o = e("kljjwGameConfig"),
    a = {
        POTHOOK_STON: function POTHOOK_STON(e, t) {
            var n = e.getComponent("kljjwPothook");
            if (n._canAddWeld) {
                (e.getComponent(cc.MouseJoint).enabled = !1), (n._canAddWeld = !1);
                var i = e.addComponent(cc.WeldJoint),
                    o = e.getChildByName("catchPoint"),
                    a = t.getChildByName("catchPoint");
                (i.connectedBody = t.getComponent(cc.RigidBody)),
                    (i.anchor = cc.v2(o.x, o.y)),
                    (i.connectedAnchor = cc.v2(a.x, a.y)),
                    (e.getComponent(cc.RigidBody).linearVelocity = cc.v2(0, 0));
            }
        },
        POTHOOK_PLUG: function POTHOOK_PLUG(e, t) {
            var n = e.getComponent("kljjwPothook");
            if (n._canAddWeld) {
                n._canAddWeld = !1;
                var i = e.addComponent(cc.WeldJoint),
                    o = e.getChildByName("catchPoint"),
                    a = t.getChildByName("catchPoint");
                (i.connectedBody = t.getComponent(cc.RigidBody)),
                    (i.anchor = cc.v2(o.x, o.y)),
                    (i.connectedAnchor = cc.v2(a.x, a.y));
            }
        },
        LADDER_GEAR_Begin: function LADDER_GEAR_Begin(e, t, n) {
            var i = e.getComponent("kljjwLadder"),
                o = Math.abs(n.y),
                a = Math.abs(n.x);
            if (!((i.isCrosswiseMove && o > a) || (!i.isCrosswiseMove && a > o))) {
                var s = e.getComponent(cc.RigidBody),
                    c = t.getComponent(cc.RigidBody),
                    r = c.angularVelocity,
                    h = t.getComponent("kljjwGear"),
                    l = i.isCrosswiseMove ? 1 : 2,
                    d = 1;
                if ((1 == l ? (d = e.y < t.y ? 1 : -1) : 2 == l && (d = e.x > t.x ? 1 : -1), !h._isTouched))
                    if (0 != h.nowSpeed || (0 == s.linearVelocity.x && 0 == s.linearVelocity.y)) {
                        var m = 4 * -r * d,
                            p = 1 == l ? cc.v2(m, 0) : cc.v2(0, m);
                        e.getComponent(cc.RigidBody).linearVelocity = p;
                    } else c.angularVelocity = 200;
            }
        },
        CLAW_CAP_Begin: function CLAW_CAP_Begin(e, t) {
            var n = e.getComponent("kljjwClaw");
            if (!n._isAddJoint) {
                var i = e.getComponent(cc.MouseJoint);
                i && (i.enabled = !1), n.setIsCatchStatu(!0), n.setOtherNodeGravity(t, !0);
                var o = t.getComponent(cc.RigidBody),
                    a = e.addComponent(cc.DistanceJoint);
                a.connectedBody = o;
                var s = e.getChildByName("catchPoint");
                a.anchor = cc.v2(s.x, s.y);
                var c = t.getChildByName("catchPoint");
                (a.connectedAnchor = cc.v2(c.x, c.y)), (n._isAddJoint = !0);
            }
        },
        CLAW_STON_Begin: function CLAW_STON_Begin(e, t) {
            var n = e.getComponent("kljjwClaw");
            if (!n._isAddJoint) {
                (n._isAddJoint = !0), n.setIsCatchStatu(!0), n.setOtherNodeGravity(t, !0);
                var i = e.getComponent(cc.MouseJoint);
                i && (i.enabled = !1);
                var o = t.getComponent(cc.RigidBody),
                    a = e.addComponent(cc.DistanceJoint),
                    s = e.getChildByName("catchPoint");
                (a.connectedBody = o), (a.anchor = cc.v2(0, s.y));
                var c = t.getChildByName("plug");
                a.connectedAnchor = cc.v2(c.x, c.y);
            }
        },
        CLAW_CIRCLE_Begin: function CLAW_CIRCLE_Begin(e, t) {
            var n = e.getComponent("kljjwClaw");
            if (!n._isAddJoint) {
                (e.getComponent(cc.MouseJoint).enabled = !1),
                    (n._isAddJoint = !0),
                    n.setIsCatchStatu(!0),
                    n.setOtherNodeGravity(t, !0);
                var i = t.getComponent(cc.RigidBody),
                    o = e.addComponent(cc.DistanceJoint);
                (o.connectedBody = i),
                    (o.anchor = cc.v2(0, -96)),
                    (o.connectedAnchor = cc.v2(0, 0)),
                    (t.getChildByName("point").active = !1);
            }
        },
        TNT_MAN_Begin: function TNT_MAN_Begin(e, t) {
            if (e && t) {
                var o = e.parent;
                if (o) {
                    var a = o.getChildByName("spEffect");
                    (a.position = e.position), (a.active = !0);
                }
                i.AudioManager.playLocalEffect(n.COMMON, "audio/tnt", !1), e.removeFromParent();
                var s = t.parent.getComponent("kljjwMan");
                s && s.setNowManDied();
            }
        },
        TNT_STON_Begin: function TNT_STON_Begin(e, t, a) {
            var s = e.parent;
            if (e && t && s) {
                var c = s.getChildByName("spEffect");
                (c.position = e.position),
                    (c.active = !0),
                    i.AudioManager.playLocalEffect(n.COMMON, "audio/tnt", !1),
                    e.removeFromParent(),
                    a.effectManager.addEffect(o.SP_EFFECT_NAME.STONBOOMEFFRCT, t),
                    t.removeFromParent(),
                    (t.active = !1),
                    (t = null);
            }
        },
        THORN_MAN_Begin: function THORN_MAN_Begin(e, t) {
            var n = t.parent;
            n && n.getComponent("kljjwMan").setNowManDied();
        },
        THORN_BALLOON_Begin: function THORN_BALLOON_Begin(e, t, n) {
            n.effectManager.addEffect(o.SP_EFFECT_NAME.BALLOON, t), t.removeFromParent(), (t = null);
        },
        BOX_MAN_Begin: function BOX_MAN_Begin(e, t, a) {
            var s = e.getComponent("kljjwBox");
            s && s.addRemoveCoin(),
                i.AudioManager.playLocalEffect(n.COMMON, "audio/box", !1),
                e.removeFromParent(),
                a.effectManager.addEffect(o.SP_EFFECT_NAME.COIN, t),
                (e.active = !1),
                (e = null);
        },
        BALL_BOX_Begin: function BALL_BOX_Begin(e, t, a) {
            var s = t.getComponent("kljjwBox");
            i.AudioManager.playLocalEffect(n.COMMON, "audio/box", !1),
                s && s.addRemoveCoin(),
                t.removeFromParent(),
                a.effectManager.addEffect(o.SP_EFFECT_NAME.COIN, t),
                (t.active = !1),
                (t = null);
        },
        FIRE_WATER_Begin: function FIRE_WATER_Begin(e) {
            e.removeFromParent(), (e.active = !1), (e = null);
        },
        TNT_BOX_Begin: function TNT_BOX_Begin(e, t, a) {
            var s = e.parent.getChildByName("spEffect");
            (s.position = e.position),
                (s.active = !0),
                i.AudioManager.playLocalEffect(n.COMMON, "audio/box", !1),
                i.AudioManager.playLocalEffect(n.COMMON, "audio/tnt", !1),
                e.removeFromParent(),
                a.effectManager.addEffect(o.SP_EFFECT_NAME.COIN, t);
            var c = t.getComponent("kljjwBox");
            c && c.addRemoveCoin(), t.removeFromParent(), (t.active = !1), (t = null);
        },
        SHOVEL_INDEPENDENT_Begin: function SHOVEL_INDEPENDENT_Begin(e, t) {
            t.removeFromParent(), (t.active = !1), (t = null);
        },
        BALL_PURPLECIRCLE_Begin: function BALL_PURPLECIRCLE_Begin(e, t, a) {
            i.AudioManager.playLocalEffect(n.COMMON, "audio/prupleCircle", !1),
                a.effectManager.addEffect(o.SP_EFFECT_NAME.PURPLECIRCLECOINEFFECT, t),
                t.getChildByName("sprite").runAction(cc.sequence(cc.scaleTo(0.1, 1.1), cc.scaleTo(0.1, 1)));
        }
    };
t.exports = a;
