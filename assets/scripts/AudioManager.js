var e = require;
var t = module;
var o = exports;
Object.defineProperty(o, "__esModule", {value: !0});
var n = e("Core"),
    i = e("ResLoaderMgr"),
    r = (function () {
        function e() {}
        return (
            Object.defineProperty(e, "maxMusicVolume", {
                get: function get() {
                    return this._maxMusicVolumn;
                },
                enumerable: !1,
                configurable: !0
            }),
            Object.defineProperty(e, "musicVolume", {
                get: function get() {
                    return this._musicVolume;
                },
                enumerable: !1,
                configurable: !0
            }),
            Object.defineProperty(e, "effectVolume", {
                get: function get() {
                    return this._effectVolume;
                },
                enumerable: !1,
                configurable: !0
            }),
            (e.init = function (e) {
                (this._musicVolume = this.getMusicVolumnLocalData()),
                    (this._effectVolume = this.getEffectVolumnLocalData()),
                    this._musicVolume > 0 && "function" == typeof e && e();
            }),
            (e.setVolume = function (e) {
                this.setMusicVolume(e), this.setEffectVolume(e);
            }),
            (e.setMusicVolume = function (e) {
                (e = e <= 0 ? 0 : this._maxMusicVolumn), (this._musicVolume = e);
                var t = e;
                this._music.forEach(function (e) {
                    return cc.audioEngine.setVolume(e, t);
                }),
                    this.setMusicVolumnLocalData(e);
            }),
            (e.setEffectVolume = function (e) {
                e < 0 ? (e = 0) : e > 1 && (e = 1), (this._effectVolume = e);
                var t = e;
                this._effect.forEach(function (e, o) {
                    return cc.audioEngine.setVolume(o, t);
                }),
                    this.setEffectVolumnLocalData(e);
            }),
            (e.playMusic = function (e) {
                this._music.has(e) && this.stopMusic(e);
                var t = cc.audioEngine.play(e, !0, this._musicVolume);
                return this._music.set(e, t), t;
            }),
            (e.playLocalMusic = function (e, t) {
                this.stopAllMusic();
                var o = this;
                i.ResLoader.load(
                    e,
                    t,
                    function (e) {
                        o._music.has(e) && o.stopMusic(e);
                        var t = cc.audioEngine.play(e, !0, o._musicVolume);
                        o._music.set(e, t);
                    },
                    cc.AudioClip
                );
            }),
            (e.stopMusic = function (e) {
                this._music.has(e) && (cc.audioEngine.stop(this._music.get(e)), this._music.delete(e));
            }),
            (e.stopAllMusic = function () {
                var e = this;
                this._music.forEach(function (t, o) {
                    return e.stopMusic(o);
                });
            }),
            (e.pauseMusic = function (e) {
                this._music.has(e) && cc.audioEngine.pause(this._music.get(e));
            }),
            (e.pauseAllMusic = function () {
                var e = this;
                this._music.forEach(function (t, o) {
                    return e.pauseMusic(o);
                });
            }),
            (e.resumeMusic = function (e) {
                this._music.has(e) && cc.audioEngine.resume(this._music.get(e));
            }),
            (e.resumeAllMusic = function () {
                var e = this;
                this._music.forEach(function (t, o) {
                    return e.resumeMusic(o);
                });
            }),
            (e.playEffect = function (e, t) {
                var o = this;
                void 0 === t && (t = !1);
                var n = cc.audioEngine.play(e, t, this._effectVolume);
                this._effect.set(n, e),
                    t ||
                        cc.audioEngine.setFinishCallback(n, function () {
                            return o._effect.delete(n);
                        });
            }),
            (e.playLocalEffect = function (e, t, o) {
                void 0 === o && (o = !1);
                var n = this;
                i.ResLoader.load(
                    e,
                    t,
                    function (e) {
                        var t = cc.audioEngine.play(e, o, n._effectVolume);
                        n._effect.set(t, e),
                            o ||
                                cc.audioEngine.setFinishCallback(t, function () {
                                    return n._effect.delete(t);
                                });
                    },
                    cc.AudioClip
                );
            }),
            (e.stopEffect = function (e) {
                var t = this;
                this._effect.forEach(function (o, n) {
                    o === e && (cc.audioEngine.stop(n), t._effect.delete(n));
                });
            }),
            (e.stopAllEffect = function () {
                var e = this;
                this._effect.forEach(function (t, o) {
                    cc.audioEngine.stop(o), e._effect.delete(o);
                });
            }),
            (e.pauseEffect = function (e) {
                this._effect.forEach(function (t, o) {
                    return t === e && cc.audioEngine.pause(o);
                });
            }),
            (e.pauseAllEffect = function () {
                this._effect.forEach(function (e, t) {
                    return cc.audioEngine.pause(t);
                });
            }),
            (e.resumeEffect = function (e) {
                this._effect.forEach(function (t, o) {
                    return t === e && cc.audioEngine.resume(o);
                });
            }),
            (e.resumeAllEffect = function () {
                this._effect.forEach(function (e, t) {
                    return cc.audioEngine.resume(t);
                });
            }),
            (e.stopAll = function () {
                this.stopAllMusic(), this.stopAllEffect();
            }),
            (e.pauseAll = function () {
                this.pauseAllMusic(), this.pauseAllEffect();
            }),
            (e.resumeAll = function () {
                this.resumeAllMusic(), this.resumeAllEffect();
            }),
            (e.setFinishCallback = function (e, t) {
                cc.audioEngine.setFinishCallback(e, function () {
                    t();
                });
            }),
            (e.setMusicVolumnLocalData = function (e) {
                n.Core.LyCommonUtils.SaveLocalStorage(this.musicLocalStr, e);
            }),
            (e.getMusicVolumnLocalData = function () {
                var e = this._maxMusicVolumn,
                    t = n.Core.LyCommonUtils.GetLocalStorage(this.musicLocalStr);
                return t && t.length > 0 && (e = Number(t)), e;
            }),
            (e.setEffectVolumnLocalData = function (e) {
                n.Core.LyCommonUtils.SaveLocalStorage(this.effectLocalStr, e);
            }),
            (e.getEffectVolumnLocalData = function () {
                var e = 1,
                    t = n.Core.LyCommonUtils.GetLocalStorage(this.effectLocalStr);
                return t && t.length > 0 && (e = Number(t)), e;
            }),
            (e._music = new Map()),
            (e._effect = new Map()),
            (e._maxMusicVolumn = 0.7),
            (e._musicVolume = 0.7),
            (e._effectVolume = 1),
            (e.musicLocalStr = "gameYbhbw_music"),
            (e.effectLocalStr = "gameYbhbw_effect"),
            e
        );
    })();
o.default = r;
