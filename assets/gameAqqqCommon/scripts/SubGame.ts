export default class SubGame {
    private scheme: string = "lineDrawn";
    public videoCallback: ((status: number) => void) | undefined;
    public interCallback: ((isShowed: boolean) => void) | undefined;
    public levelCallback: ((levelCount: number) => void) | undefined;
    public getMusicVolumeCallback: ((musicVolume: number) => void) | undefined;
    public getSoundVolumeCallback: ((soundVolume: number) => void) | undefined;

    public backHome() {
        const backUrl = `${this.scheme}://backHome=1`;
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //激励视频
    public showVideo(callback: (status: number) => void, scene: string) {
        console.log("激励视频");
        this.videoCallback = callback;
        const backUrl = `${this.scheme}://showVideo=1&scene=${scene}`;
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //插屏
    public showInter(callback: (isShowed: boolean) => void, scene: string) {
        this.interCallback = callback;
        const backUrl = `${this.scheme}://showInter=true&scene=${scene}`;
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //banner
    public showBanner() {
        const backUrl = `${this.scheme}://showBanner=1`
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //获取关卡
    public getLevel(gameName: string, callback: (levelCount: number) => void) {
        this.levelCallback = callback;
        const backUrl = `${this.scheme}://getLevel=${gameName}`
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //保存关卡
    public saveLevel(gameName: string, levelCount: number) {
        // this.saveLevelCallback=callback;
        const backUrl = `${this.scheme}://setLevel=${gameName}&level=${levelCount}`
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //音乐
    public getMusicVolume(callback: (musicVolume: number) => void) {
        this.getMusicVolumeCallback = callback;
        const backUrl = `${this.scheme}://music=1`
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

    //音效
    public getSoundVolume(callback: (soundCallback: number) => void) {
        this.getSoundVolumeCallback = callback;
        const backUrl = `${this.scheme}://sound=1`
        if ((<any>window).CocosBridge && typeof (<any>window).CocosBridge.onJSCallback === "function") {
            (<any>window).CocosBridge.onJSCallback(backUrl);
        }
        else {
            document.location = backUrl;
        }
    }

}
export let subGame = new SubGame();
(<any>window).subGame = subGame;
