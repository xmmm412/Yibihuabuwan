var e = require;
var t = module;
var o = e("UtilTime"),
    n = {
        OnlineData: [
            [
                [1, 6e4, 6e3],
                [2, 5e4, 5e3],
                [3, 4e4, 4e3],
                [4, 3e4, 3e3],
                [5, 2e4, 2e3],
                [6, 2e4, 2e3],
                [7, 2e4, 2e3],
                [8, 3e4, 3e3],
                [9, 4e4, 4e3],
                [10, 5e4, 5e3],
                [11, 6e4, 6e3],
                [12, 1e5, 1e4],
                [13, 8e4, 8e3],
                [14, 5e4, 5e3],
                [15, 3e4, 3e3],
                [16, 4e4, 4e3],
                [17, 5e4, 5e3],
                [18, 7e4, 7e3],
                [19, 8e4, 8e3],
                [20, 1e5, 1e4],
                [21, 9e4, 9e3],
                [22, 8e4, 8e3],
                [23, 7e4, 7e3],
                [24, 6e4, 6e3]
            ],
            [
                [1, 8e4, 8e3],
                [2, 7e4, 7e3],
                [3, 6e4, 6e3],
                [4, 5e4, 5e3],
                [5, 4e4, 4e3],
                [6, 3e4, 3e3],
                [7, 2e4, 2e3],
                [8, 2e4, 2e3],
                [9, 3e4, 3e3],
                [10, 4e4, 4e3],
                [11, 6e4, 6e3],
                [12, 1e5, 1e4],
                [13, 8e4, 8e3],
                [14, 7e4, 7e3],
                [15, 6e4, 6e3],
                [16, 5e4, 5e3],
                [17, 6e4, 6e3],
                [18, 7e4, 7e3],
                [19, 8e4, 8e3],
                [20, 1e5, 1e4],
                [21, 9e4, 9e3],
                [22, 8e4, 8e3],
                [23, 7e4, 7e3],
                [24, 9e4, 9e3]
            ]
        ],
        getOnlineNum: function getOnlineNum(e) {
            var t;
            void 0 === e && (e = 1);
            var i = o.getHours();
            if (i == this.lastOnlineHours) {
                var r = o.getMinutes();
                r == this.lastOnlineMinutes
                    ? (t = this.lastOnlineMinutesNum + 20 * Math.random() * (Math.random() > 0.5 ? 1 : -1))
                    : ((t = this.lastOnlineNum + 200 * Math.random() * (Math.random() > 0.5 ? 1 : -1)),
                      (this.lastOnlineMinutes = r),
                      (this.lastOnlineMinutesNum = t));
            } else {
                0 == i && (i = 24);
                var a = (o.getWhatDay() <= 5 ? n.OnlineData[0] : n.OnlineData[1])[i - 1],
                    s = a[1],
                    c = a[2];
                (t = s + Math.random() * c), (this.lastOnlineNum = t), (this.lastOnlineHours = i);
            }
            return Math.floor(e * t);
        }
    };
t.exports = n;
