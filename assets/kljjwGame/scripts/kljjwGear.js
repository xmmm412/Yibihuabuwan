var e = require;
var t = module;
var n = cc.Enum({NORMAL: 0, SCREW: 1}),
    i = e("kljjwFollowShadow");
cc.Class({
    extends: cc.Component,
    properties: {
        gearType: {type: cc.Enum(n), default: n.NORMAL},
        canMove: !1,
        needRotation: !1,
        isDynamic: !1,
        angularSpeed: 200,
        needAddFollowNode: !1,
        fire: cc.Node,
        drawWater: cc.Node,
        _isContact: !1,
        _isTouched: !1,
        _isSearched: !1,
        _connectGear: null
    },
    onLoad: function onLoad() {
        (this.mMainScene = cc.find("Canvas").getComponent("kljjwGameManager")),
            (this.bgSpf = this.node.getChildByName("sprite").getComponent(cc.Sprite));
        var e = this.node.parent;
        (this.shadowLayer = e.parent.getChildByName("shadowLayer")),
            (this.rigidBody = this.node.getComponent(cc.RigidBody)),
            (this.rotationPointNode = this.node.getChildByName("point")),
            (this.screwNode = this.node.getChildByName("screw")),
            (this.revoluteJoint = this.node.getComponent(cc.RevoluteJoint)),
            (this.isCloseMove = !1),
            this.setNeedRotation(),
            this.setGearType(),
            this.setDynamic(),
            this.setCanMove(),
            this.addFollowNode();
    },
    addFollowNode: function addFollowNode() {
        if (this.needAddFollowNode) {
            this.node.zIndex = 10;
            var e = new cc.Node();
            (e.addComponent(cc.Sprite).spriteFrame = this.bgSpf.spriteFrame),
                (e.color = new cc.color(0, 0, 0)),
                e.addComponent(i).setFollowTarget(this.node),
                this.shadowLayer.addChild(e),
                (e.x = this.node.x),
                (e.y = this.node.y),
                (e.opacity = 50),
                (e.zIndex = 9);
        }
    },
    start: function start() {
        var e = this.node.getChildByName("fan");
        e && e.getComponent(cc.Widget).updateAlignment();
    },
    setGearType: function setGearType() {
        this.gearType == n.NORMAL
            ? (this.node.removeComponent(cc.RevoluteJoint), (this.screwNode.active = !1))
            : this.gearType == n.SCREW && (this.screwNode.active = !0);
    },
    doingGearMountFunc: function doingGearMountFunc(e) {
        this.setShowerHeadStatu(e), this.setCupStatu(e), this.setFanStatu(e), this.setDrawWaterStatu(e);
    },
    setDrawWaterStatu: function setDrawWaterStatu(e) {
        var t = this.drawWater;
        if (t) {
            var n = t.getComponent("kljjwDrawWater");
            e && 0 != this.rigidBody.angularVelocity ? (n._isOpen = !0) : (n._isOpen = !1);
        }
    },
    setShowerHeadStatu: function setShowerHeadStatu(e) {
        var t = this.node.getChildByName("showerHead");
        if (t) {
            var n = t.getChildByName("sprite"),
                i = t.getChildByName("psgb"),
                o = i.getChildByName("zhuan");
            if (e && 0 != this.rigidBody.angularVelocity) {
                (this.showerIsOpen = !0),
                    o.runAction(cc.rotateBy(1, 360).repeatForever()),
                    (i.active = !0),
                    (n.active = !1);
                var a = this.mMainScene.playing.children[0].getChildByName("fire");
                a &&
                    a.runAction(
                        cc.sequence(
                            cc.delayTime(0.5),
                            cc.fadeOut(0.5),
                            cc.callFunc(function () {
                                a.removeAllChildren(), (a.opacity = 255);
                            })
                        )
                    );
            } else (this.showerIsOpen = !1), (i.active = !1), (n.active = !0), o.stopAllActions();
        }
    },
    setCupStatu: function setCupStatu(e) {
        var t = this.node.getChildByName("cup");
        if (t) {
            var n = t.getComponent(cc.Animation);
            e && 0 != this.rigidBody.angularVelocity
                ? ((this.cupIsOpen = !0), n.play())
                : ((this.cupIsOpen = !1), n.stop(), (t.scale = 1));
        }
    },
    setFanStatu: function setFanStatu(e) {
        var t = this.node.getChildByName("fan");
        if (t) {
            var n = t.getComponent("kljjwFan");
            e && 0 != this.rigidBody.angularVelocity ? n.setFanOpenStatu(!0) : n.setFanOpenStatu(!1);
        }
    },
    pauseCup: function pauseCup(e) {
        var t = this.node.getChildByName("cup");
        if (t) {
            var n = t.getComponent(cc.Animation);
            e ? this.cupIsOpen && n.stop() : this.cupIsOpen && n.play();
        }
    },
    setCanMove: function setCanMove(e) {
        (this.canMove = e || this.canMove),
            this.canMove
                ? ((this.rotationPointNode.active = !0),
                  this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
                  this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
                  this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this))
                : ((this.rotationPointNode.active = !1),
                  this.node.hasEventListener(cc.Node.EventType.TOUCH_START) &&
                      this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this),
                  this.node.hasEventListener(cc.Node.EventType.TOUCH_END) &&
                      this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
                  this.node.hasEventListener(cc.Node.EventType.TOUCH_CANCEL) &&
                      this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this));
    },
    setDynamic: function setDynamic(e) {
        (this.isDynamic = e || this.isDynamic),
            this.isDynamic
                ? ((this.rigidBody.type = cc.RigidBodyType.Dynamic),
                  (this.initRigidBodyType = cc.RigidBodyType.Dynamic))
                : ((this.rigidBody.type = cc.RigidBodyType.Kinematic),
                  (this.initRigidBodyType = cc.RigidBodyType.Kinematic));
    },
    setNeedRotation: function setNeedRotation(e) {
        (this.needRotation = e || this.needRotation),
            this.needRotation
                ? ((this.rigidBody.angularVelocity = this.angularSpeed),
                  (this.nowSpeed = this.angularSpeed),
                  this.doingGearMountFunc(!0))
                : ((this.rigidBody.angularVelocity = 0), (this.nowSpeed = 0), this.doingGearMountFunc(!1));
    },
    setClickCallFunc: function setClickCallFunc(e) {
        this.clickCallFunc = e;
    },
    setReleaseCallfunc: function setReleaseCallfunc(e) {
        this.releaseCallfunc = e;
    },
    onTouchStart: function onTouchStart(e) {
        this.isCloseMove ||
            (this.mMainScene.setGearSpeed(!0),
            (this.rigidBody.type = cc.RigidBodyType.Dynamic),
            (this.lastTouchPoint = e.touch.getLocation()),
            (this.rotationPointNode.active = !1),
            (this._isTouched = !0),
            "function" == typeof this.clickCallFunc && this.clickCallFunc());
    },
    runReleaseCallfunc: function runReleaseCallfunc() {
        "function" == typeof this.releaseCallfunc && this.releaseCallfunc(),
            (this.clickCallFunc = null),
            (this.releaseCallfunc = null);
    },
    addElemToFirstTouchArray: function addElemToFirstTouchArray(e, t) {
        -1 == e.firstTouchGearArray.indexOf(t) && e.firstTouchGearArray.push(t);
    },
    onTouchEnd: function onTouchEnd() {
        this.isCloseMove ||
            (this.mMainScene.setGearSpeed(!1),
            (this.rotationPointNode.active = !0),
            (this.rotationPointNode.x = 0),
            (this.rotationPointNode.y = 0),
            (this._isTouched = !1),
            (this.rigidBody.type = cc.RigidBodyType.Kinematic),
            (this.rigidBody.linearVelocity = cc.v2(0, 0)),
            this.mMainScene.judgeGearsStatu());
    },
    judgeGearIsContactLadder: function judgeGearIsContactLadder(e) {
        for (
            var t = e.convertToWorldSpaceAR(cc.v2(0, 0)),
                n = cc.v2(t.x - e.width / 2, t.y - e.height / 2),
                i = cc.v2(t.x - e.width / 2, t.y + e.height / 2),
                o = cc.v2(t.x + e.width / 2, t.y - e.height / 2),
                a = cc.v2(t.x + e.width / 2, t.y + e.height / 2),
                s = [cc.v2(t.x, t.y), n, i, o, a],
                c = (e.getComponent(cc.RigidBody), 0);
            c < this.mMainScene.gears.childrenCount;
            c++
        ) {
            var r = this.mMainScene.gears.children[c],
                h = r.getComponent("Gear"),
                l = r.convertToWorldSpaceAR(cc.v2(0, 0));
            if (r && r.active && h && 0 != h.nowSpeed) {
                var d = {position: cc.v2(l.x, l.y), radius: r.width / 2},
                    m = cc.Intersection.polygonCircle(s, d);
                if ((console.log("isContact = ", m), m)) return;
            }
        }
    },
    onBeginContact: function onBeginContact() {
        this._isContact = !0;
    },
    onEndContact: function onEndContact() {
        this._isContact = !1;
    },
    onPreSolve: function onPreSolve() {},
    onPostSolve: function onPostSolve() {}
});
