var t = require;
var e = module;
var o,
    i = t("jxdnMStorage"),
    n = (o = t("jxdnConfig")) && o.__esModule ? o : {default: o},
    a = t("AllGameConfigs"),
    s = t("Core"),
    c = t("PlaformConfig"),
    r = t("LyConcealAdConfig"),
    d = t("ttConstant");
cc.Class({
    extends: cc.Component,
    properties: {
        node_grap: cc.Node,
        node_points: cc.Node,
        node_main: cc.Node,
        node_game: cc.Node,
        node_content: cc.Node,
        node_complete: cc.Node,
        node_incomplete: cc.Node,
        node_answer: cc.Node,
        node_btn_prompt: cc.Node,
        node_btn_jump: cc.Node,
        node_win: cc.Node,
        node_title: cc.Node,
        node_edit: cc.Node,
        node_aim_area: cc.Node,
        node_guide: cc.Node,
        node_finger: cc.Node,
        node_share_video: cc.Node,
        sp_point: cc.Sprite,
        label_check_point: cc.Label,
        label_difference: cc.Label,
        label_input: cc.Label
    },
    onLoad: function onLoad() {
        (this.mCheckPoint = []), this.generateLyjxdnConfig();
        var t = s.Core.LyCommonUtils.GetLocalStorage("jxdnConfig.G_Label_Num");
        null == t || "" == t || t.length <= 0
            ? ((n.default.G_Label_Num = 1),
              s.Core.LyCommonUtils.SaveLocalStorage("jxdnConfig.G_Label_Num", n.default.G_Label_Num))
            : (n.default.G_Label_Num = JSON.parse(s.Core.LyCommonUtils.GetLocalStorage("jxdnConfig.G_Label_Num"))),
            console.log("jxdnConfig.G_Label_Num = ", n.default.G_Label_Num);
        var e = s.Core.LyCommonUtils.GetLocalStorage("jxdnConfig.G_Actual_Label_Num");
        null == e || "" == e
            ? ((n.default.G_Actual_Label_Num = 0),
              s.Core.LyCommonUtils.SaveLocalStorage("jxdnConfig.G_Actual_Label_Num", n.default.G_Actual_Label_Num))
            : (n.default.G_Actual_Label_Num = JSON.parse(
                  s.Core.LyCommonUtils.GetLocalStorage("jxdnConfig.G_Actual_Label_Num")
              ));
        var o = s.Core.LyCommonUtils.GetLocalStorage("jxdnConfig.G_Arr_Label_Num2");
        null == o || "" == o
            ? this.mSortCheckPoint()
            : (this.mCheckPoint = JSON.parse(s.Core.LyCommonUtils.GetLocalStorage("jxdnConfig.G_Arr_Label_Num2"))),
            (this.mDrawStatus = !1),
            (this.mDrawPos = {}),
            (this.mDrawMap = new Map()),
            (this.grapArr = []),
            (this._mNodeWidth = this.node.width),
            (this._mNodeHeight = this.node.height),
            (this._mGraCtx = this.node_grap.getComponent(cc.Graphics));
    },
    start: function start() {
        this._mShowGame(!1),
            this._mNowPassPoint(!1),
            (this.mNodeMainScript = this.node_main.getComponent("jxdnMain")),
            this.mNodeMainScript.OpenMian(this),
            this.PlayBGMusic();
    },
    onEnable: function onEnable() {
        this.node_grap.on(cc.Node.EventType.TOUCH_START, this.onTouchstart, this),
            this.node_grap.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this),
            this.node_grap.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
            this.node_grap.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    },
    onDisable: function onDisable() {
        (this.node_incomplete.getComponent(cc.Sprite).spriteFrame = null),
            this.node_grap.off(cc.Node.EventType.TOUCH_START, this.onTouchstart, this),
            this.node_grap.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this),
            this.node_grap.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this),
            this.node_grap.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    },
    onTouchstart: function onTouchstart(t) {
        var e = t.touch._point;
        this._mGraCtx.moveTo(e.x, e.y),
            (this.mDrawStatus = !0),
            (this.mDrawPos = e.clone()),
            this.grapArr.push({x: parseInt(e.x), y: parseInt(e.y)});
    },
    onTouchMove: function onTouchMove(t) {
        var e = t.touch._point;
        this.mDrawPos.sub(e).mag() < 10 ||
            (this._mGraCtx.lineTo(e.x, e.y),
            (this.mDrawPos = e.clone()),
            this._mGraCtx.stroke(),
            this.grapArr.push({x: parseInt(e.x), y: parseInt(e.y)}));
    },
    onTouchEnd: function onTouchEnd() {
        (this.mDrawStatus = !1), (this.mDrawPos = {}), this._mCompareShape();
    },
    mSortCheckPoint: function mSortCheckPoint() {
        for (var t = [], e = 0; e < n.default.G_Check_Point_Setting.length; e++) {
            for (var o = !0, i = 0; i < n.default.G_Check_Set.length; i++) {
                n.default.G_Check_Set[i] == e && (o = !1);
            }
            32 != e && 84 != e && 85 != e && 86 != e && 79 != e && 81 != e && 82 != e && 150 != e && o && t.push(e);
        }
        for (this.mCheckPoint = n.default.G_Check_Set.concat(); t.length > 0; ) {
            var a = Math.floor(Math.random() * t.length),
                c = t.splice(a, 1);
            this.mCheckPoint.push(c[0]);
        }
        s.Core.LyCommonUtils.SaveLocalStorage("jxdnConfig.G_Arr_Label_Num2", JSON.stringify(this.mCheckPoint));
    },
    _mNowPassPoint: function _mNowPassPoint(t) {
        var e = this;
        if (
            (this._mShowCompletePic(!1),
            (this.node_answer.active = !1),
            (this.label_check_point.string = n.default.G_Label_Num),
            n.default.G_Label_Num < this.mCheckPoint.length)
        )
            n.default.G_Actual_Label_Num = this.mCheckPoint[n.default.G_Label_Num - 1];
        else {
            var o = Math.floor(Math.random() * this.mCheckPoint.length);
            n.default.G_Actual_Label_Num = this.mCheckPoint[o];
        }
        var i = n.default.G_Check_Point_Setting[n.default.G_Actual_Label_Num].id,
            c = "jxdnSkin_" + (Math.floor((i - 1) / 60) + 1);
        s.Core.ResLoader.load(
            c,
            n.default.G_Check_Point_Setting[n.default.G_Actual_Label_Num].id + "-1",
            function (t) {
                var o = e.node_incomplete.getComponent(cc.Sprite),
                    i = o.spriteFrame;
                i && i.decRef(),
                    (o.spriteFrame = t),
                    t.addRef(),
                    (e.node_incomplete.width = 1080),
                    (e.node_incomplete.height = 900);
            },
            cc.SpriteFrame
        ),
            s.Core.ResLoader.load(
                c,
                "" + i,
                function (t) {
                    var o = e.node_complete.getComponent(cc.Sprite),
                        i = o.spriteFrame;
                    i && i.decRef(),
                        (o.spriteFrame = t),
                        t.addRef(),
                        (e.node_complete.width = 1080),
                        (e.node_complete.height = 900);
                },
                cc.SpriteFrame
            );
        var r = n.default.G_Check_Point_Setting[n.default.G_Actual_Label_Num].title + "";
        s.Core.ResLoader.load(
            a.JXDN_BUNDLE_NAMES.TITLE,
            r,
            function (t) {
                e.node_title.getComponent(cc.Sprite).spriteFrame = t;
            },
            cc.SpriteFrame
        );
        var d = 0,
            _ = 0,
            l = 0,
            h = 0;
        (this.passPointArr = []), this.node_points.removeAllChildren();
        for (var m = n.default.G_Check_Point_Setting[n.default.G_Actual_Label_Num].point, u = 0; u < m.length; u++) {
            var p = new cc.Node();
            (p.addComponent(cc.Sprite).spriteFrame = this.sp_point.spriteFrame),
                (p.width = 2 * n.default.G_Aim_Point_Width),
                (p.height = 2 * n.default.G_Aim_Point_Height),
                (p.x = m[u].x),
                (p.y = m[u].y),
                this.node_points.addChild(p);
            var f = this.node_points.convertToWorldSpaceAR(cc.v2(m[u].x, m[u].y));
            this.passPointArr.push(f),
                d < f.x && (d = f.x),
                l > f.x && (l = f.x),
                _ < f.y && (_ = f.y),
                h > f.y && (h = f.y);
        }
        (this.pointRegion = {}),
            (this.pointRegion.minX = d - 100),
            (this.pointRegion.maxX = l + 100),
            (this.pointRegion.maxY = _ - 100),
            (this.pointRegion.minY = h + 100),
            (this.node_guide.active = !1),
            n.default.G_Label_Num < 3 &&
                t &&
                ((this.node_guide.active = !0),
                (this.node_finger.x = m[0].x + 80),
                (this.node_finger.y = m[0].y),
                this.scheduleOnce(this.mGuideAni, 0.5));
    },
    mGuideAni: function mGuideAni() {
        var t = n.default.G_Check_Point_Setting[n.default.G_Actual_Label_Num].point,
            e = 1;
        this.schedule(function o() {
            if (e < t.length) return (this.node_finger.x = t[e].x + 80), (this.node_finger.y = t[e].y), void e++;
            this.unschedule(o, this);
        }, 0.1);
    },
    _mCompareShape: function _mCompareShape() {
        if (this.grapArr.length > this.passPointArr.length * n.default.G_Exceed_Point_Multiple) this._mClearDraw();
        else {
            for (var t = 0, e = 0; e < this.grapArr.length; e++) {
                var o = this.grapArr[e],
                    i = o.x - n.default.G_Aim_Point_Width,
                    a = o.x + n.default.G_Aim_Point_Width,
                    s = o.y - n.default.G_Aim_Point_Height,
                    c = o.y + n.default.G_Aim_Point_Height;
                if (
                    (this.pointRegion.minX > a ||
                        this.pointRegion.maxX < i ||
                        this.pointRegion.minY > c ||
                        this.pointRegion.maxY < s) &&
                    ++t > this.passPointArr.length * n.default.G_Aim_Point_Multiple
                )
                    return console.error("超出目标的点数太多了"), void this._mClearDraw();
            }
            this._mDrawThoughAim();
        }
    },
    _mDrawThoughAim: function _mDrawThoughAim() {
        var t = [0, 0, 0, 0],
            e = !1,
            o = parseInt(this.passPointArr.length / 4),
            i = [];
        this.mDrawMap.forEach(function (e) {
            0 <= e && e < o ? t[0]++ : o <= e && e < 2 * o ? t[1]++ : 2 * o <= e && e < 3 * o ? t[2]++ : t[3]++,
                i.push(e);
        }),
            t[0] > 0 && t[2] > 0 && (e = !0),
            t[1] > 0 && t[1] > 0 && (e = !0),
            i.length > n.default.G_Ami_Point && e && this._mPassSuccess(),
            this._mClearDraw();
    },
    _mPassSuccess: function _mPassSuccess() {
        s.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/win", !1),
            (this.node_guide.active = !1),
            (this.node_answer.active = !1),
            s.Core.PlatformCtrl.openConcealAd(r.LyConcealAdConfig.enter_end_jxdn),
            (this.node_complete.active = !0),
            this._mShowCompletePic(!0),
            this._mShowBntJump(!1),
            (this.node_win.active = !0);
    },
    openWxInterstitialAd: function openWxInterstitialAd() {
        var t = this,
            e = null;
        wx.createInterstitialAd && (e = wx.createInterstitialAd({adUnitId: "adunit-10824d7d6c002b87"})),
            e &&
                e.show().catch(function (e) {
                    console.error(e), t.showPromoteSplash();
                });
    },
    _mClearDraw: function _mClearDraw() {
        (this.grapArr = []), this._mGraCtx.clear(), this.mDrawMap.clear();
    },
    OnStartGame: function OnStartGame() {
        s.Core.PlatformCtrl.closeBanner(),
            this._mShowGame(!0),
            (this.node_grap.active = !0),
            this._mShowBntJump(!0),
            (this.node_win.active = !1),
            (this.node_edit.active = !1),
            this._mNowPassPoint(!0);
    },
    update: function update() {
        if (this.mDrawStatus && this.mDrawPos.x && this.mDrawPos.y)
            for (var t = 0; t < this.passPointArr.length; t++) {
                var e = this.mDrawPos.x - this.passPointArr[t].x,
                    o = this.mDrawPos.y - this.passPointArr[t].y;
                Math.sqrt(Math.pow(e, 2) + Math.pow(o, 2)) <
                    n.default.G_Check_Point_Setting[n.default.G_Actual_Label_Num].distance_mistake &&
                    this.mDrawMap.set(t, t);
            }
    },
    PlayBGMusic: function PlayBGMusic() {
        s.Core.AudioManager.playLocalMusic(a.JXDN_BUNDLE_NAMES.COMMON, "audio/BGM");
    },
    onClickBtnNext: function onClickBtnNext() {
        s.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            this._mStorageInfo(),
            this._mNowPassPoint(!0),
            this._mShowBntJump(!0),
            (this.node_win.active = !1);
    },
    onClickBtnPrompt: function onClickBtnPrompt() {
        var t = this;
        s.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            n.default.G_Screen_Record
                ? (this.node_answer.active = !0)
                : s.Core.PlatformCtrl.openConcealAd(
                      r.LyConcealAdConfig.all_video,
                      function (e) {
                          e ? (t.node_answer.active = !0) : s.Core.LyUtils.showToast("看完视频才能得到本关提示");
                      },
                      function () {
                          s.Core.LyUtils.showToast("暂无广告");
                      }
                  );
    },
    onClickBtnJump: function onClickBtnJump() {
        if (
            (s.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            n.default.G_Screen_Record)
        )
            return this._mStorageInfo(), this._mNowPassPoint(!0), void (this.node_win.active = !1);
        var t = this,
            e = function e(_e) {
                _e
                    ? (t._mStorageInfo(), t._mNowPassPoint(!0), (t.node_win.active = !1))
                    : s.Core.LyUtils.showToast("看完视频才能跳过本关");
            };
        s.Core.PlatformCtrl.openConcealAd(
            r.LyConcealAdConfig.all_video,
            function (t) {
                e(t);
            },
            function () {
                s.Core.LyUtils.showToast("暂无广告");
            }
        );
    },
    onClickBtnBack: function onClickBtnBack() {
        s.Core.AudioManager.playLocalEffect(a.JXDN_BUNDLE_NAMES.COMMON, "audio/button", !1),
            this.mNodeMainScript.ChangeLabelNum(),
            this._mShowGame(!1),
            s.Core.PlatformCtrl.openBanner();
    },
    _mShowCompletePic: function _mShowCompletePic(t) {
        (this.node_incomplete.active = !t), (this.node_complete.active = t);
    },
    _mShowGame: function _mShowGame(t) {
        (this.node_main.active = !t), (this.node_game.active = t), (d.ttConstant.ttZhuo = !t);
    },
    _mShowBntJump: function _mShowBntJump(t) {
        if (n.default.G_Screen_Record) return (this.node_btn_prompt.active = t), void (this.node_btn_jump.active = t);
        var e =
            s.Core.PlatformCtrl.checkIsVideo(r.LyConcealAdConfig.all_video) &&
            s.Core.PlatformCtrl.isAdReady(c.AD_NAME.VIDEO);
        (this.node_btn_prompt.active = t && e), (this.node_btn_jump.active = t && e);
    },
    _mStorageInfo: function _mStorageInfo() {
        n.default.G_Label_Num++,
            s.Core.LyCommonUtils.SaveLocalStorage("jxdnConfig.G_Label_Num", n.default.G_Label_Num),
            s.Core.LyCommonUtils.SaveLocalStorage("jxdnConfig.G_Actual_Label_Num", n.default.G_Actual_Label_Num);
    },
    onClickBtnShareVideo: function onClickBtnShareVideo() {},
    showPromoteSplash: function showPromoteSplash() {},
    generateLyjxdnConfig: function generateLyjxdnConfig() {},
    onClickBtnEditMode: function onClickBtnEditMode() {
        this._mShowGame(!0),
            (n.default.G_Edit_Check_Point = (0, i.readFile)("data")),
            null == n.default.G_Edit_Check_Point && (n.default.G_Edit_Check_Point = []),
            (this.node_grap.active = !1),
            this._mShowBntJump(!1),
            (this.node_win.active = !1),
            (this.node_edit.active = !0),
            (this.mEditLabelNum = 0),
            (this.label_input.string = this.mEditLabelNum),
            this.onClickBtnEditNext();
    },
    onClickBtnEditNext: function onClickBtnEditNext() {
        var t = this;
        if (((this.mEditData = {}), this.mEditLabelNum > 0)) {
            this.mEditData.distance_mistake = this.mDifference;
            for (var e = !1, o = 0; o < n.default.G_Edit_Check_Point.length; o++) {
                this.mEditData.id == n.default.G_Edit_Check_Point[o].id &&
                    ((n.default.G_Edit_Check_Point[o] = this.mEditData), (e = !0));
            }
            e || n.default.G_Edit_Check_Point.push(this.mEditData),
                (0, i.writeFile)("data", n.default.G_Edit_Check_Point);
        }
        this._mShowCompletePic(!1),
            (this.mDifference = 30),
            (this.label_difference.string = "当前误差值是：" + this.mDifference);
        var a = parseInt(this.label_input.string);
        a == this.mEditLabelNum
            ? (this.mEditLabelNum++, (this.label_input.string = this.mEditLabelNum))
            : (this.mEditLabelNum = a),
            (this.label_check_point.string = this.mEditLabelNum),
            (this.mEditData.id = this.mEditLabelNum),
            (this.mEditData.point = []),
            this.node_aim_area.removeAllChildren();
        var c = "jxdnSkin_" + (Math.floor((this.mEditLabelNum - 1) / 60) + 1);
        s.Core.ResLoader.load(
            c,
            this.mEditLabelNum + "-1",
            function (e) {
                (t.node_incomplete.getComponent(cc.Sprite).spriteFrame = e),
                    (t.node_incomplete.width = 1080),
                    (t.node_incomplete.height = 900);
            },
            cc.Sprite
        ),
            s.Core.ResLoader.load(
                c,
                "" + this.mEditLabelNum,
                function (e) {
                    (t.node_complete.getComponent(cc.Sprite).spriteFrame = e),
                        (t.node_complete.width = 1080),
                        (t.node_complete.height = 900);
                },
                cc.Sprite
            );
    },
    onClickBtnEditUndo: function onClickBtnEditUndo() {
        var t = this.mEditData.point.length;
        if (t > 0) {
            var e = this.node_aim_area.children[t - 1];
            this.node_aim_area.removeChild(e), this.mEditData.point.pop();
        }
    },
    onClickBtnEditGear: function onClickBtnEditGear(t, e) {
        (this.mDifference = 5 * parseInt(e)), (this.label_difference.string = "当前误差值是：" + this.mDifference);
    },
    onClickBtnEditSwitch: function onClickBtnEditSwitch() {
        (this.node_incomplete.active = !this.node_incomplete.active),
            (this.node_complete.active = !this.node_complete.active);
    },
    onClickBtnEdit: function onClickBtnEdit(t) {
        var e = t.touch._point,
            o = new cc.Node();
        (o.addComponent(cc.Sprite).spriteFrame = this.sp_point.spriteFrame),
            (o.width = 2 * n.default.G_Aim_Point_Width),
            (o.height = 2 * n.default.G_Aim_Point_Height);
        var i = this.node_aim_area.convertToNodeSpace(cc.v2(e.x, e.y));
        (i.x = parseInt(i.x)),
            (i.y = parseInt(i.y)),
            (o.x = parseInt(i.x)),
            (o.y = parseInt(i.y)),
            this.mEditData.point.push(i),
            this.node_aim_area.addChild(o);
    }
});
