var e = require;
var t = module;
var o = exports;
var _n,
    i =
        (this && this.__extends) ||
        ((_n = function n(e, t) {
            return (_n =
                Object.setPrototypeOf ||
                ({__proto__: []} instanceof Array &&
                    function (e, t) {
                        e.__proto__ = t;
                    }) ||
                function (e, t) {
                    for (var o in t) {
                        Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    }
                })(e, t);
        }),
        function (e, t) {
            function o() {
                this.constructor = e;
            }
            _n(e, t), (e.prototype = null === t ? Object.create(t) : ((o.prototype = t.prototype), new o()));
        }),
    c =
        (this && this.__decorate) ||
        function (e, t, o, n) {
            var i,
                c = arguments.length,
                a = c < 3 ? t : null === n ? (n = Object.getOwnPropertyDescriptor(t, o)) : n;
            if (
                "object" == (typeof Reflect === "undefined" ? "undefined" : typeof Reflect) &&
                "function" == typeof Reflect.decorate
            )
                a = Reflect.decorate(e, t, o, n);
            else
                for (var r = e.length - 1; r >= 0; r--) {
                    (i = e[r]) && (a = (c < 3 ? i(a) : c > 3 ? i(t, o, a) : i(t, o)) || a);
                }
            return c > 3 && a && Object.defineProperty(t, o, a), a;
        };
Object.defineProperty(o, "__esModule", {value: !0});
var a = cc._decorator,
    r = a.ccclass,
    s = (a.property, e("AqqqCommon")),
    l = e("AqqqGameGoods"),
    d = new Array(
        1,
        1,
        1,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        1,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        1,
        1,
        1,
        3,
        2,
        1,
        1,
        1,
        2,
        1,
        2,
        5,
        5,
        1,
        1,
        1,
        1,
        2,
        4,
        1,
        3,
        2,
        1,
        1,
        2,
        3,
        2,
        4,
        2,
        2,
        1,
        1,
        2,
        2,
        2,
        1,
        1,
        2,
        1,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        3,
        2,
        2,
        1,
        2,
        2,
        2,
        1,
        2,
        1,
        1,
        1,
        3,
        1,
        2,
        1,
        4,
        2,
        2,
        2,
        2,
        1,
        1,
        1,
        2,
        2,
        2,
        1,
        2,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        3,
        3,
        3,
        3,
        1,
        5,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        1,
        0,
        0,
        0,
        0,
        0,
        0
    ),
    u = (function (e) {
        function t() {
            var _this = (null !== e && e.apply(this, arguments)) || this;
            // _this.timeoutTimer = null;
            // _this.isTiming = false;
            // _this.TIMEOUT_SECONDS = 30;
            return _this;
        }
        return (
            i(t, e),
            // (t.prototype.startTimer=function(){
            //     if (this.isTiming) return;
                
            //     this.isTiming = true;
            //     console.log("计时器启动，30秒后未通关则判定失败");
            //     this.timeoutTimer = setTimeout(() => {
            //         this.handleTimeoutFail();
            //     }, this.TIMEOUT_SECONDS * 1000);
            // }),
            // (t.prototype.clearTimer = function () {
            //     if (this.timeoutTimer) {
            //         clearTimeout(this.timeoutTimer);
            //         this.timeoutTimer = null;
            //     }
            //     this.isTiming = false;
            //     console.log("计时器已清空");
            // }),
            // (t.prototype.handleTimeoutFail = function () {
            //     console.log("30秒超时，判定失败！");
            //     this.isTiming = false;

            //     // 关闭物理引擎（和原有失败逻辑保持一致）
            //     cc.director.getPhysicsManager().enabled = !1;

            //     // 重置笔画数（和原有失败逻辑保持一致）
            //     s.default.drawTaken = 0;

            //     // 派发失败事件（复用原有失败事件逻辑）
            //     var failEvent = new cc.Event.EventCustom("fail", !0);
            //     // 补充失败事件的detail（和原有逻辑对齐，无奖励则设为0）
            //     failEvent.detail = {
            //         star: 0,
            //         gold: 0,
            //         pos: this.node.parent.convertToWorldSpaceAR(cc.v2(this.node.x, this.node.y))
            //     };
            //     // 延迟派发事件（和原有失败逻辑的延迟保持一致）
            //     setTimeout(() => {
            //         this.node.dispatchEvent(failEvent);
            //     }, 1500);
            // }),
            (t.prototype.start = function () {
                // this.startTimer();
            }),
            (t.prototype.onBeginContact = function (e, t, o) {
                if ("ball2" == o.node.name) {
                    // this.clearTimer();
                    cc.log("WIN!!!"), (s.default.deathOnARoll = 0);
                    var n = l.AqqqGameGoods.getGoodsNum(
                            l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)]
                        ),
                        i = l.AqqqGameGoods.getGoodsNum(l.AqqqGameGoods.GoodsId_Gold),
                        c = i,
                        a = 0;
                    if (s.default.drawTaken <= d[parseInt(s.default.currentLvlNum)])
                        switch (((a = 3), n.toString())) {
                            case s.default.CURRENTLEVEL.toString():
                                (i += 50),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        3
                                    );
                                break;
                            case "1":
                                (i += 40),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        3
                                    );
                                break;
                            case "2":
                                (i += 20),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        3
                                    );
                                break;
                            case "3":
                                i += 3;
                        }
                    else if (s.default.drawTaken <= d[parseInt(s.default.currentLvlNum)] + 5)
                        switch (((a = 2), n.toString())) {
                            case s.default.CURRENTLEVEL.toString():
                                (i += 30),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        2
                                    );
                                break;
                            case "1":
                                (i += 20),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        2
                                    );
                                break;
                            case "2":
                            case "3":
                                i += 2;
                        }
                    else
                        switch (((a = 1), n.toString())) {
                            case s.default.CURRENTLEVEL.toString():
                                (i += 10),
                                    l.AqqqGameGoods.setGoodsNum(
                                        l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum)],
                                        1
                                    );
                                break;
                            case "1":
                            case "2":
                            case "3":
                                i += 1;
                        }
                    parseInt(s.default.currentLvlNum) < s.default.MAXChapter &&
                        l.AqqqGameGoods.getGoodsNum(
                            l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum) + 1]
                        ) == s.default.LOCKED &&
                        l.AqqqGameGoods.setGoodsNum(
                            l.AqqqGameGoods.GoodsId_Chapter[parseInt(s.default.currentLvlNum) + 1],
                            s.default.CURRENTLEVEL
                        ),
                        l.AqqqGameGoods.setGoodsNum(l.AqqqGameGoods.GoodsId_Gold, i),
                        (cc.director.getPhysicsManager().enabled = !1);
                    var r = new cc.Event.EventCustom("win", !0);
                    (r.detail = {
                        star: a,
                        gold: i - c,
                        pos: this.node.parent.convertToWorldSpaceAR(
                            cc.v2((this.node.x + o.node.x) / 2, (this.node.y + o.node.y) / 2)
                        )
                    }),
                        this.node.dispatchEvent(r);
                }
                // else if(s.default.drawTaken>=5)
                // {
                //     console.log("失败");
                //     var r = new cc.Event.EventCustom("fail", !0);
                //     (r.detail = {
                //         star: a,
                //         gold: i - c,
                //         pos: this.node.parent.convertToWorldSpaceAR(
                //             cc.v2((this.node.x + o.node.x) / 2, (this.node.y + o.node.y) / 2)
                //         )
                //     }),
                //     s.default.drawTaken=0;
                //     setTimeout(() => {
                //         this.node.dispatchEvent(r);
                //     }, 1500);    
                // }
                ("dieBlock" != o.node.name && "laser" != o.node.name) ||
                    ("laser" == o.node.name && (this.node.active = !1),
                    "ball1" == this.node.name || this.node.name,
                    // this.clearTimer(),
                    this.node.dispatchEvent(new cc.Event.EventCustom("fail", !0)),
                    (cc.director.getPhysicsManager().enabled = !1));
            }
        ),
            c([r], t)
        );
    })(cc.Component);
o.default = u;
