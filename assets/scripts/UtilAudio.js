var e = require;
var t = module;
var o = e("UtilFunc"),
    n = e("UtilStorage"),
    i = e("UtilLog"),
    r = {
        _mIsInited: !1,
        _mIsNeedSave: !1,
        _mPlayingMusicClip: null,
        _mAudioMap: null,
        _mAudioLock: !1,
        init: function init() {
            if (!this._mIsInited) {
                var e = n.getLocal("key_utilAudioMap");
                null == e || "" === e
                    ? ((this._mAudioMap = {musicStatus: !0, musicVolume: 0.5, effectStatus: !0, effectVolume: 0.8}),
                      (this._mIsNeedSave = !0))
                    : ((this._mAudioMap = JSON.parse(e)),
                      (this._mAudioMap.musicStatus = o.parseBool(this._mAudioMap.musicStatus)),
                      (this._mAudioMap.effectStatus = o.parseBool(this._mAudioMap.effectStatus))),
                    this.setMusicVolume(this._mAudioMap.musicVolume),
                    this.setEffectVolume(this._mAudioMap.effectVolume),
                    this.save(),
                    (this._mIsInited = !0);
            }
        },
        save: function save() {
            if (this._mIsNeedSave) {
                var e = JSON.stringify(this._mAudioMap);
                n.setLocal("key_utilAudioMap", e), (this._mIsNeedSave = !1);
            } else i.logTrace("UtilAudo - save - no need save");
        },
        setAudioLock: function setAudioLock(e) {
            this._mAudioLock = e;
        },
        stopAll: function stopAll() {
            this._mAudioLock || (cc.audioEngine.stopAll(), (this._mPlayingMusicClip = null));
        },
        pauseAll: function pauseAll() {
            this._mAudioLock || cc.audioEngine.pauseAll();
        },
        resumeAll: function resumeAll() {
            this._mAudioLock || cc.audioEngine.resumeAll();
        },
        setCurrentTime: function setCurrentTime(e, t) {
            this._mAudioLock || cc.audioEngine.setCurrentTime(e, t);
        },
        getCurrentTime: function getCurrentTime(e) {
            return cc.audioEngine.getCurrentTime(e);
        },
        getDuration: function getDuration(e) {
            return cc.audioEngine.getDuration(e);
        },
        getMusicStatus: function getMusicStatus() {
            return this._mAudioMap.musicStatus;
        },
        setMusicStatus: function setMusicStatus(e, t) {
            this._mAudioLock ||
                ("boolean" != typeof e && (e = o.parseBool(e)),
                this._mAudioMap.musicStatus != e
                    ? ((this._mAudioMap.musicStatus = e), (this._mIsNeedSave = !0), this.save())
                    : i.logTrace("UtilAudio - setMusicStatus same"),
                e ? this.resumeMusic(t) : this.pauseMusic());
        },
        isMusicPlaying: function isMusicPlaying() {
            return cc.audioEngine.isMusicPlaying();
        },
        getMusicVolume: function getMusicVolume() {
            return this._mAudioMap.musicVolume || 1;
        },
        setMusicVolume: function setMusicVolume(e) {
            this._mAudioLock ||
                ("number" != typeof (e = parseFloat(e)) && (e = 1),
                this._mAudioMap.musicVolume != e
                    ? ((this._mAudioMap.musicVolume = e), (this._mIsNeedSave = !0), this.save())
                    : console.log("UtilAudio - setMusicVolume same"),
                cc.audioEngine.setMusicVolume(e));
        },
        playMusic: function playMusic(e, t) {
            if ((void 0 === t && (t = !0), !this._mAudioLock))
                return this._mAudioMap && this._mAudioMap.musicStatus && e
                    ? ((this._mPlayingMusicClip = e), cc.audioEngine.playMusic(e, t))
                    : null;
        },
        stopMusic: function stopMusic() {
            this._mAudioLock ||
                (this._mPlayingMusicClip && (cc.audioEngine.stopMusic(), (this._mPlayingMusicClip = null)));
        },
        pauseMusic: function pauseMusic() {
            this._mAudioLock || (this._mPlayingMusicClip && cc.audioEngine.pauseMusic());
        },
        resumeMusic: function resumeMusic(e) {
            void 0 === e && (e = null),
                this._mAudioLock ||
                    (this._mAudioMap.musicStatus &&
                        (!e && this._mPlayingMusicClip ? cc.audioEngine.resumeMusic() : e && this.playMusic(e)));
        },
        getEffectStatus: function getEffectStatus() {
            var e = this._mAudioMap.effectStatus;
            return (null != e && "boolean" == typeof e) || (e = !0), e;
        },
        setEffectStatus: function setEffectStatus(e) {
            this._mAudioLock ||
                ("boolean" != typeof e && (e = o.parseBool(e)),
                this._mAudioMap.effectStatus != e
                    ? ((this._mAudioMap.effectStatus = e), (this._mIsNeedSave = !0), this.save())
                    : i.logTrace("UtilAudio - setEffectStatus same"),
                e ? this.resumeAllEffects() : this.pauseAllEffects());
        },
        getEffectVolume: function getEffectVolume() {
            return this._mAudioMap.effectVolume || 1;
        },
        setEffectVolume: function setEffectVolume(e) {
            this._mAudioLock ||
                ("number" != typeof (e = parseFloat(e)) && (e = 1),
                this._mAudioMap.effectVolume != e &&
                    ((this._mAudioMap.effectVolume = e), (this._mIsNeedSave = !0), this.save()),
                cc.audioEngine.setEffectsVolume(e));
        },
        playEffect: function playEffect(e, t) {
            if ((void 0 === t && (t = !1), !this._mAudioLock))
                return this._mAudioMap && this._mAudioMap.effectStatus && e ? cc.audioEngine.playEffect(e, t) : null;
        },
        stopEffect: function stopEffect(e) {
            this._mAudioLock || (e && cc.audioEngine.stopEffect(e));
        },
        pauseEffect: function pauseEffect(e) {
            this._mAudioLock || (e && cc.audioEngine.pauseEffect(e));
        },
        resumeEffect: function resumeEffect(e) {
            this._mAudioLock || (this._mAudioMap.effectStatus && e && cc.audioEngine.resumeEffect(e));
        },
        stopAllEffects: function stopAllEffects() {
            this._mAudioLock || cc.audioEngine.stopAllEffects();
        },
        pauseAllEffects: function pauseAllEffects() {
            this._mAudioLock || cc.audioEngine.pauseAllEffects();
        },
        resumeAllEffects: function resumeAllEffects() {
            this._mAudioLock || (this._mAudioMap.effectStatus && cc.audioEngine.resumeAllEffects());
        }
    };
t.exports = r;
