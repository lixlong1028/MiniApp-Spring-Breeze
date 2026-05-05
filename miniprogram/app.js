App({
  onLaunch() {
    // 初始化云开发
    if (!wx.cloud) {
      console.warn('请使用 2.2.3 或以上的基础库以使用云能力')
    } else {
      wx.cloud.init({
        // 把这里的环境ID，换成你在微信公众平台云开发控制台里的环境ID
        env: "cloudbase-d1g9at1j7fc1c4e61", 
        traceUser: true
      })
    }
  },
  globalData: {
    // 全局数据
  }
})