var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.ToutiaoGameRecorderTs = void 0);
var n = e("PlaformConfig"),
    i = e("Core"),
    r = e("PlatformCtrl"),
    a = e("LoadBundleConfigs"),
    s = e("ttUtils"),
    c = (function () {
        function e() {}
        return (
            (e.initRecord = function (e, t) {
                var o = this;
                if (
                    (void 0 === e && (e = 5),
                    void 0 === t && (t = 5),
                    r.PlatformCtrl.getPlatformType() == n.PLATFORM.TouTiaoGame)
                ) {
                    (this.startTime = e), (this.stopTime = t), (this.startRecordTime = 0), (this.currState = 2);
                    var i = window.tt.getGameRecorderManager();
                    (this.recorder = i),
                        i.onError(function (e) {
                            console.log(e);
                        }),
                        i.onStart(function () {
                            var e = new Date().getTime();
                            (o.startRecordTime = e), o.updateRecordState(1);
                        }),
                        i.onStop(function (e) {
                            console.log("录屏结束", e),
                                o.updateRecordState(2),
                                (o.videoPath = e.videoPath),
                                o.updateRecordState(4);
                        }),
                        i.onResume(function () {}),
                        i.onPause(function () {}),
                        this.doTimeSchedule();
                }
            }),
            (e.doTimeRun = function () {
                !this._isPause &&
                    this._isStart &&
                    ((this._doingTime += 1), this._doingTime >= 290 && this.stopRecord(!1));
            }),
            (e.doTimeSchedule = function () {
                var e = this;
                setTimeout(function () {
                    e.doTimeRun(), e.doTimeSchedule();
                }, 1e3);
            }),
            (e.startRecord = function () {
                r.PlatformCtrl.getPlatformType() == n.PLATFORM.TouTiaoGame &&
                    (this._isStart && this.stopRecord(!1),
                    console.log("开始录制"),
                    (this._doingTime = 0),
                    (this.videoPath = ""),
                    (this._isPause = !1),
                    (this.clipIndexList = []),
                    (this._isStart = !0),
                    window.tt.getGameRecorderManager().start({duration: 290}));
            }),
            (e.stopRecord = function (e) {
                if ((void 0 === e && (e = !0), r.PlatformCtrl.getPlatformType() != n.PLATFORM.TouTiaoGame)) return !1;
                if ((console.log("停止录制"), !this._isStart)) return e;
                this._isStart = !1;
                var t = new Date().getTime();
                return e
                    ? t - this.startRecordTime < 3e3
                        ? (i.Core.LyUtils.showToast("录屏失败：录屏时长低于 3 秒"), !1)
                        : ((this.startRecordTime = t), window.tt.getGameRecorderManager().stop(), !0)
                    : ((this.startRecordTime = t), window.tt.getGameRecorderManager().stop(), !1);
            }),
            (e.pauseRecord = function () {
                r.PlatformCtrl.getPlatformType(), n.PLATFORM.TouTiaoGame;
            }),
            (e.resumeRecord = function () {
                r.PlatformCtrl.getPlatformType(), n.PLATFORM.TouTiaoGame;
            }),
            (e.recordClip = function (e) {
                void 0 === e && (e = [3, 5]), r.PlatformCtrl.getPlatformType(), n.PLATFORM.TouTiaoGame;
            }),
            (e.isVideoShare = function () {
                return r.PlatformCtrl.getPlatformType() == n.PLATFORM.TouTiaoGame && !!this.videoPath;
            }),
            (e.shareVideo = function () {
                var e = this;
                r.PlatformCtrl.getPlatformType() == n.PLATFORM.TouTiaoGame &&
                    (this.videoPath
                        ? window.tt.shareAppMessage({
                              channel: "video",
                              title: "我来分享一下",
                              desc: "这游戏挺好玩",
                              imageUrl: "",
                              templateId: "",
                              query: "",
                              extra: {
                                  videoPath: this.videoPath,
                                  videoTopics: ["来看看这精彩瞬间", "这也太好玩了呀"],
                                  withVideoId: !0
                              },
                              success: function success(t) {
                                  console.log(t.videoId),
                                      console.log("分享视频成功"),
                                      e.updateRecordState(2),
                                      e.toVideoView(t.videoId),
                                      s.ttUtils.ordinaryObjectEvent("user_success_show", {ret: "success"});
                              },
                              fail: function fail(t) {
                                  e.updateRecordState(2),
                                      console.log("分享视频失败", t),
                                      s.ttUtils.ordinaryObjectEvent("user_success_show", {ret: "fail"});
                              }
                          })
                        : console.log("没有找到视频  不能分享"));
            }),
            (e.toVideoView = function (e) {
                window.tt.navigateToVideoView({
                    videoId: e,
                    success: function success() {
                        console.log("done");
                    },
                    fail: function fail(e) {
                        1006 === e.errCode && i.Core.LyUtils.showToast("分享失败");
                    }
                });
            }),
            (e.getCurrentState = function () {
                return this.currState;
            }),
            (e.updateRecordState = function (e) {
                if (e == this.currState) return !1;
                this.currState = e;
                var t = new cc.Event.EventCustom(this.EventName, !0);
                return (t.detail = {state: this.currState}), this.recorderTTEvent.dispatchEvent(t), !0;
            }),
            (e.addShareLayer = function () {
                r.PlatformCtrl.getPlatformType() == n.PLATFORM.TouTiaoGame &&
                    i.Core.ResLoader.load(
                        a.BUNDLE_NAMES.COMMON,
                        "3rd/toutiao/prefab/toutiaoShareLayer",
                        function (e) {
                            var t = cc.instantiate(e);
                            (cc.find("Canvas") ? cc.find("Canvas") : cc.director.getScene().children[0]).addChild(t),
                                (t.zIndex = 502);
                        },
                        cc.Prefab
                    );
            }),
            (e.clipIndexList = []),
            (e.recorder = null),
            (e.videoPath = ""),
            (e.currState = 0),
            (e.recorderTTEvent = new cc.EventTarget()),
            (e.EventName = "RECORD_STATE_CHANGE"),
            (e._time = 0),
            (e._isPause = !1),
            (e._isStart = !1),
            (e.startTime = 0),
            (e.stopTime = 0),
            (e.startRecordTime = 0),
            (e._doingTime = 0),
            e
        );
    })();
o.ToutiaoGameRecorderTs = c;
