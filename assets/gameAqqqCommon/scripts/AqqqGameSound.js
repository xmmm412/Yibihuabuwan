var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0}), (o.AqqqGameSound = void 0);
var n = e("Core"),
    i = e("AllGameConfigs"),
    c = (function () {
        function e() {}
        return (
            (e.init = function () {}),
            (e.switchOn = function () {
                this.soundSwitch || ((this.soundSwitch = !0), this.playMusic(this.musicClip));
            }),
            (e.switchOff = function () {
                this.soundSwitch && ((this.soundSwitch = !1), this.stopAll());
            }),
            (e.getSwitch = function () {
                return this.soundSwitch;
            }),
            (e.stopAll = function () {
                this.stopdMusic(), this.stopAllEffects();
            }),
            (e.pauseAll = function () {
                this.pauseMusic(), this.pauseAllEffects();
            }),
            (e.resumeAll = function () {
                this.resumeMusic(), this.resumeAllEffects();
            }),
            (e.playButtonEffect = function () {
                n.Core.AudioManager.playLocalEffect(i.AQQQ_BUNDLE_NAMES.COMMON, "audio/Button");
            }),
            (e.forcePlayMusic = function () {
                n.Core.AudioManager.playLocalMusic(i.AQQQ_BUNDLE_NAMES.COMMON, "audio/BGM");
            }),
            (e.playMusic = function (e, t) {
                return this.getSwitch() && this.musicClip != e
                    ? (this.stopdMusic(),
                      (this.musicStatus = 1),
                      (null != t && null != t) || (t = !0),
                      (this.musicClip = e),
                      (this.musicAudioId = cc.audioEngine.playMusic(e, t)),
                      this.musicAudioId)
                    : -1;
            }),
            (e.getMusicVolume = function () {
                return this.musicVolume;
            }),
            (e.setMusicVolume = function () {
                cc.audioEngine.setMusicVolume(this.musicVolume);
            }),
            (e.isMusicPlaying = function () {
                return !(!this.getSwitch() || 0 == this.musicStatus) && null != this.musicClip;
            }),
            (e.stopdMusic = function () {
                (this.musicStatus = 0), (this.musicClip = null), cc.audioEngine.stopMusic();
            }),
            (e.pauseMusic = function () {
                (this.musicStatus = 2), cc.audioEngine.pauseMusic();
            }),
            (e.resumeMusic = function () {
                cc.audioEngine.resumeMusic();
            }),
            (e.playEffect = function (e) {
                return this.getSwitch() ? cc.audioEngine.playEffect(e, !1) : -1;
            }),
            (e.getEffectsVolume = function () {
                return this.effectVolume;
            }),
            (e.setEffectsVolume = function (e) {
                this.effectVolume = e;
            }),
            (e.stopEffect = function (e) {
                cc.audioEngine.stopEffect(e);
            }),
            (e.pauseEffects = function (e) {
                cc.audioEngine.pauseEffect(e);
            }),
            (e.resumeEffects = function (e) {
                cc.audioEngine.resumeEffect(e);
            }),
            (e.stopAllEffects = function () {
                cc.audioEngine.stopAllEffects();
            }),
            (e.pauseAllEffects = function () {
                cc.audioEngine.pauseAllEffects();
            }),
            (e.resumeAllEffects = function () {
                cc.audioEngine.resumeAllEffects();
            }),
            (e.soundSwitch = !0),
            (e.musicClip = null),
            (e.musicAudioId = -1),
            (e.musicStatus = 0),
            (e.musicVolume = 1),
            (e.effectVolume = 1),
            (e.isInited = !1),
            e
        );
    })();
o.AqqqGameSound = c;
