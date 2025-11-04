var e = require;
var t = module;
var n = e("AllGameConfigs").KLJJW_BUNDLE_NAMES,
    i = e("Core").Core;
cc.Class({
    extends: cc.Component,
    properties: {
        leftNode: cc.Node,
        rightNode: cc.Node,
        _leftScrew: null,
        _rightScrew: null,
        _leftIsLocked: !1,
        _rightIsLocked: !1
    },
    onLoad: function onLoad() {
        this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
            this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
            this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    },
    start: function start() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwGameManager")),
            (this.gears = this.mMainScene.gears),
            (this.rigidBody = this.node.getComponent(cc.RigidBody)),
            (this.physicsBox = this.node.getComponent(cc.PhysicsBoxCollider));
    },
    onTouchStart: function onTouchStart(e) {
        var t = this;
        this.mMainScene.setGearSpeed(!0);
        var n = e.touch.getLocation(),
            i = this.node.convertToNodeSpaceAR(cc.v2(n.x, n.y));
        this._leftIsLocked && i.x < this.leftNode.x + this.leftNode.width / 2
            ? (this.scheduleOnce(function () {
                  t._leftIsLocked = !1;
              }, 1),
              this._leftScrew.removeComponent(cc.RevoluteJoint),
              this.node.getComponent(cc.WeldJoint) && (this.openCloseMove(), this.node.removeComponent(cc.WeldJoint)))
            : this._rightIsLocked &&
              i.x > this.rightNode.x - this.rightNode.width / 2 &&
              (this.scheduleOnce(function () {
                  t._rightIsLocked = !1;
              }, 1),
              this._rightScrew.removeComponent(cc.RevoluteJoint),
              this.node.getComponent(cc.WeldJoint) && (this.openCloseMove(), this.node.removeComponent(cc.WeldJoint)));
    },
    openCloseMove: function openCloseMove() {
        if (this._leftScrew) {
            var e = this._leftScrew.parent.getComponent("kljjwGear");
            (e.isCloseMove = !1), e.needRotation || (e.nowSpeed = 0), (e._connectGear = null);
        }
        if (this._rightScrew) {
            var t = this._rightScrew.parent.getComponent("kljjwGear");
            (t.isCloseMove = !1), t.needRotation || (t.nowSpeed = 0), (t._connectGear = null);
        }
        this.mMainScene.judgeGearsStatu();
    },
    onTouchEnd: function onTouchEnd() {
        this.mMainScene.setGearSpeed(!1);
    },
    onTouchCancel: function onTouchCancel() {
        this.mMainScene.setGearSpeed(!1);
    },
    addLeftNail: function addLeftNail(e) {
        i.AudioManager.playLocalEffect(n.COMMON, "audio/wrench", !1), (this._leftIsLocked = !0);
        var t = e.getChildByName("screw"),
            o = t.addComponent(cc.RevoluteJoint);
        (o.connectedBody = this.rigidBody),
            (o.anchor = cc.v2(0, 0)),
            (o.connectedAnchor = cc.v2(this.leftNode.x, 0)),
            (this.leftRevoluteJoint = o),
            (this._leftScrew = t),
            this.addWeldJoint(t, !0);
    },
    addRightNail: function addRightNail(e) {
        i.AudioManager.playLocalEffect(n.COMMON, "audio/wrench", !1), (this._rightIsLocked = !0);
        var t = e.getChildByName("screw"),
            o = t.addComponent(cc.RevoluteJoint);
        (o.connectedBody = this.rigidBody),
            (o.anchor = cc.v2(0, 0)),
            (o.connectedAnchor = cc.v2(this.rightNode.x, 0)),
            (this.rightRevoluteJoint = o),
            (this._rightScrew = t),
            this.addWeldJoint(t, !1);
    },
    updateLeftNail: function updateLeftNail() {
        if (this.leftRevoluteJoint) {
            var e = this.leftRevoluteJoint;
            (e.anchor = cc.v2(0, 0)),
                (e.connectedAnchor = cc.v2(-this.node.width / 2 + this.leftNode.width / 2, 0)),
                e.apply();
        }
    },
    updateRightNail: function updateRightNail() {
        if (this.rightRevoluteJoint) {
            var e = this.rightRevoluteJoint;
            (e.anchor = cc.v2(0, 0)),
                (e.connectedAnchor = cc.v2(this.node.width / 2 - this.rightNode.width / 2, 0)),
                e.apply();
        }
    },
    addWeldJoint: function addWeldJoint(e, t) {
        if ((void 0 === t && (t = !0), this._rightIsLocked && this._leftIsLocked)) {
            var n = this._leftScrew.parent,
                i = this._rightScrew.parent;
            (n.getChildByName("point").active = !0),
                (i.getChildByName("point").active = !0),
                (n.getComponent(cc.RigidBody).angularVelocity = 0),
                (i.getComponent(cc.RigidBody).angularVelocity = 0),
                (n.angle = 0),
                (i.angle = 0);
            var o = n.convertToWorldSpaceAR(cc.v2(0, 0)),
                a = i.convertToWorldSpaceAR(cc.v2(0, 0)),
                s = (a.x - o.x) * (a.x - o.x),
                c = (a.y - o.y) * (a.y - o.y),
                r = Math.sqrt(s + c) + this.leftNode.width / 2 + this.rightNode.width / 2;
            (this.node.width = r), (this.physicsBox.size.width = r), this.physicsBox.apply();
            var h = cc.v2(n.x, n.y),
                l = cc.v2(i.x, i.y),
                d = Math.atan2(l.y - h.y, l.x - h.x) / 0.017453292,
                m = this.node.addComponent(cc.WeldJoint);
            (m.connectedBody = e.getComponent(cc.RigidBody)),
                (m.referenceAngle = d),
                (n.getComponent(cc.RigidBody).angularVelocity = 0),
                (i.getComponent(cc.RigidBody).angularVelocity = 0);
            var p = cc.v2(0, 0);
            (p = t ? cc.v2(this.leftNode.x, 0) : cc.v2(this.rightNode.x, 0)),
                (m.anchor = p),
                (m.connectedAnchor = cc.v2(e.x, e.y)),
                this.updateLeftNail(),
                this.updateRightNail();
            var j = n.getComponent("kljjwGear"),
                u = j.nowSpeed,
                g = i.getComponent("kljjwGear"),
                v = g.nowSpeed;
            (j._connectGear = i), (g._connectGear = j);
            var w = !1;
            j && 0 != u ? (g.nowSpeed = u) : g && 0 != v && ((j.nowSpeed = v), (w = !0)),
                (j.isCloseMove = !0),
                (g.isCloseMove = !0),
                this.mMainScene.setGearSpeed(!1),
                w
                    ? (this.mMainScene.judgeGearIsContact(n), j.doingGearMountFunc(!0))
                    : (this.mMainScene.judgeGearIsContact(i), g.doingGearMountFunc(!0));
        }
    },
    judgeWrenchContactNodeSpeed: function judgeWrenchContactNodeSpeed() {
        if (this._leftScrew && this._rightScrew) {
            var e = this._leftScrew.parent,
                t = this._rightScrew.parent,
                n = e.getComponent("kljjwGear").nowSpeed,
                i = t.getComponent("kljjwGear").nowSpeed;
            0 != n && this.mMainScene.judgeGearIsContact(e), 0 != i && this.mMainScene.judgeGearIsContact(t);
        }
    },
    update: function update() {
        if (!this._leftIsLocked || !this._rightIsLocked)
            for (var e = 0; e < this.gears.childrenCount; e++) {
                var t = this.gears.children[e],
                    n = t.getChildByName("screw");
                if (n && 0 != t.active && n.active) {
                    var i = n.convertToWorldSpaceAR(cc.v2(0, 0));
                    if (!this._leftIsLocked) {
                        var o = this.leftNode.convertToWorldSpaceAR(cc.v2(0, 0)),
                            a = o.x - i.x,
                            s = o.y - i.y;
                        a * a + s * s <= 900 && this.addLeftNail(t);
                    }
                    if (!this._rightIsLocked) {
                        var c = this.rightNode.convertToWorldSpaceAR(cc.v2(0, 0)),
                            r = c.x - i.x,
                            h = c.y - i.y;
                        r * r + h * h <= 900 && this.addRightNail(t);
                    }
                    if (this._leftIsLocked && this._rightIsLocked) return;
                }
            }
    }
});
