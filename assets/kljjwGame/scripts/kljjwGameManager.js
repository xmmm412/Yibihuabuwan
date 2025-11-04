var e = require;
var t = module;
var n = e("kljjwGameModule"),
    i = e("kljjwGameData"),
    o = e("kljjwGameConfig"),
    a = e("Core").Core,
    s = e("AllGameConfigs").KLJJW_BUNDLE_NAMES;
e("PlaformConfig").AD_NAME,
    cc.Class({
        extends: cc.Component,
        properties: {
            isDegug: !1,
            playing: cc.Node,
            layers: cc.Node,
            _gameIsOver: !1,
            lvLabel: cc.Label,
            selectLvEditBox: cc.EditBox
        },
        onLoad: function onLoad() {
            (this.mMainScene = this.node.getComponent("kljjwMainScene")),
                (this.mSpEffectManager = this.node.getComponent("kljjwSpEffectManager")),
                this.beginPhysicsSystem();
        },
        start: function start() {
            this.toNextLevel(!1, !0);
        },
        addLevel: function addLevel() {
            (i.nowLv += 1), a.LyCommonUtils.SaveLocalStorage(o.LOCAL_DATA_NAMES.LEVEL, i.nowLv);
        },
        addSpEffect: function addSpEffect(e, t) {
            this.mSpEffectManager.addEffect(e, t);
        },
        getTestLv: function getTestLv() {
            this.selectLvEditBox.string.length > 0 &&
                ((i.nowLv = Number(this.selectLvEditBox.string)),
                this.loadLvPrefab(i.nowLv),
                (this.selectLvEditBox.string = ""),
                (this.lvLabel.string = i.nowLv));
        },
        toNextLevel: function toNextLevel(e, t) {
            void 0 === e && (e = !0), void 0 === t && (t = !1), e && this.addLevel();
            var s = n.getNowLevel(i.nowLv);
            t &&
                i.nowLv > o._maxLevel &&
                (s = parseInt(a.LyCommonUtils.GetLocalStorage(o.LOCAL_DATA_NAMES.NOWLVPREFABINDEX, 5))),
                this.loadLvPrefab(s),
                (this.lvLabel.string = i.nowLv);
        },
        updateAllManSkin: function updateAllManSkin() {
            var e = this.playing.children[0];
            if (e)
                for (var t = e.getComponentsInChildren("kljjwMan"), n = 0; n < t.length; n++) {
                    t[n].setNowManSkin();
                }
        },
        loadLvPrefab: function loadLvPrefab(e) {
            var t = this,
                n = "lv_" + e;
            a.LyCommonUtils.SaveLocalStorage(o.LOCAL_DATA_NAMES.NOWLVPREFABINDEX, e),
                a.ResLoader.load(
                    s.MAP,
                    n,
                    function (e) {
                        t.playing.removeAllChildren(), (t._gameIsOver = !1);
                        var n = cc.instantiate(e);
                        t.getAllRotationGears(n), (n.position = cc.v2(0, 0)), t.playing.addChild(n);
                    },
                    cc.Prefab
                );
        },
        loadGameEndLayer: function loadGameEndLayer(e) {
            var t = this;
            a.ResLoader.load(
                s.END,
                "prefab/gameEndLayer",
                function (n) {
                    var i = cc.instantiate(n);
                    t.layers.addChild(i), i.getComponent("kljjwGameEndLayer").init(e);
                },
                cc.Prefab
            ),
                e && n.preloadNowLevelPrefab(i.nowLv + 1);
        },
        getAllRotationGears: function getAllRotationGears(e) {
            (this.gears = e.getChildByName("gears")),
                (this.ladders = e.getChildByName("ladders")),
                (this.rotationGears = []),
                (this.dynamicGears = []),
                (this.ladderArray = []);
            for (var t = 0; t < this.gears.childrenCount; t++) {
                var n = this.gears.children[t],
                    i = n.getComponent("kljjwGear");
                n && n.active && i && i.needRotation
                    ? this.rotationGears.push(n)
                    : n && n.active && i && !i.needRotation && this.dynamicGears.push(n);
            }
            for (var o = 0; o < this.ladders.childrenCount; o++) {
                var a = this.ladders.children[o];
                this.ladderArray.push(a);
            }
        },
        setGearSpeed: function setGearSpeed(e) {
            for (var t = 0; t < this.gears.childrenCount; t++) {
                var n = this.gears.children[t],
                    i = n.getComponent(cc.RigidBody),
                    o = n.getComponent("kljjwGear");
                if (o && n.active) {
                    var a = n.getChildByName("blackCircle"),
                        s = o.nowSpeed >= 0 ? 1 : -1;
                    e && 0 != o.nowSpeed
                        ? ((i.angularVelocity = 20 * s), o.pauseCup(!0))
                        : ((i.angularVelocity = o.nowSpeed), o.pauseCup(!1)),
                        a && (a.getComponent(cc.RigidBody).angularVelocity = i.angularVelocity);
                }
            }
        },
        setGearSpeedStop: function setGearSpeedStop() {
            for (var e = 0; e < this.gears.childrenCount; e++) {
                var t = this.gears.children[e],
                    n = t.getComponent(cc.RigidBody);
                t.getComponent("kljjwGear").needRotation && (n.angularVelocity = 0);
            }
        },
        beginPhysicsSystem: function beginPhysicsSystem() {
            (cc.director.getPhysicsManager().enabled = !0),
                this.isDegug &&
                    (cc.director.getPhysicsManager().debugDrawFlags =
                        cc.PhysicsManager.DrawBits.e_aabbBit |
                        cc.PhysicsManager.DrawBits.e_pairBit |
                        cc.PhysicsManager.DrawBits.e_centerOfMassBit |
                        cc.PhysicsManager.DrawBits.e_jointBit |
                        cc.PhysicsManager.DrawBits.e_shapeBit);
        },
        checkAABBTouch: function checkAABBTouch(e, t) {
            return e.xMin <= t.xMax && e.yMin <= t.yMax && e.xMax >= t.xMin && e.yMax >= t.yMin;
        },
        judgeTwoGearIsToued: function judgeTwoGearIsToued(e, t) {
            var n = !1;
            if ("gear" == e.group && "gear" == t.group) {
                var i = e.convertToWorldSpaceAR(cc.v2(0, 0)),
                    o = t.convertToWorldSpaceAR(cc.v2(0, 0)),
                    a = (i.x - o.x) * (i.x - o.x),
                    s = (i.y - o.y) * (i.y - o.y);
                Math.sqrt(a + s) < e.width / 2 + t.width / 2 - 2 && (n = !0);
            }
            return n;
        },
        setConnectGearSpeed: function setConnectGearSpeed(e) {
            var t = e.getComponent("kljjwGear"),
                n = t._connectGear;
            if (null != n) {
                var i = n.getComponent("kljjwGear"),
                    o = n.getComponent(cc.RigidBody);
                (i.nowSpeed = t.nowSpeed),
                    (o.angularVelocity = t.nowSpeed),
                    (i._isSearched = !0),
                    i.doingGearMountFunc(!0),
                    this.judgeGearIsContact(n);
            }
        },
        judgeGearIsContact: function judgeGearIsContact(e) {
            var t = e.getComponent("kljjwGear");
            t && (t._isSearched = !0);
            for (var n = 0; n < this.dynamicGears.length; n++) {
                var i = this.dynamicGears[n],
                    o = i.getComponent("kljjwGear"),
                    a = i.getComponent(cc.RigidBody);
                o &&
                    e != i &&
                    !o._isSearched &&
                    this.judgeTwoGearIsToued(e, i) &&
                    ((a.angularVelocity = -t.nowSpeed),
                    (o.nowSpeed = -t.nowSpeed),
                    (o._isSearched = !0),
                    o.doingGearMountFunc(!0),
                    this.judgeGearIsContact(i),
                    this.setConnectGearSpeed(i));
            }
        },
        judgeGearsStatu: function judgeGearsStatu() {
            for (var e = 0; e < this.dynamicGears.length; e++) {
                var t = this.dynamicGears[e].getComponent("kljjwGear");
                t && (t._isSearched = !1);
            }
            for (var n = 0; n < this.rotationGears.length; n++) {
                var i = this.rotationGears[n];
                this.judgeGearIsContact(i), this.setConnectGearSpeed(i);
            }
            var o = this.playing.children[0].getChildByName("wrench");
            o && o.getComponent("kljjwWrench").judgeWrenchContactNodeSpeed();
            for (var a = 0; a < this.dynamicGears.length; a++) {
                var s = this.dynamicGears[a],
                    c = s.getComponent(cc.RigidBody),
                    r = s.getComponent("kljjwGear");
                r && !r._isSearched && ((c.angularVelocity = 0), (r.nowSpeed = 0), r.doingGearMountFunc(!1));
            }
        }
    });
