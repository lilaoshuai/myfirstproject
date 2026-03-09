App({
  globalData: {
    userInfo: null,
    token: null,
    points: 0
  },

  onLaunch() {
    // 检查登录状态
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
      // 获取用户信息
      this.getUserInfo()
    }
  },

  // 获取用户信息
  getUserInfo() {
    wx.request({
      url: 'https://your-api-domain.com/api/user/info',
      header: {
        'Authorization': 'Bearer ' + this.globalData.token
      },
      success: (res) => {
        if (res.data.code === 200) {
          this.globalData.userInfo = res.data.data
          this.globalData.points = res.data.data.points || 0
        }
      }
    })
  },

  // 全局登录方法
  login(phone, code, callback) {
    wx.request({
      url: 'https://your-api-domain.com/api/login',
      method: 'POST',
      data: { phone, code },
      success: (res) => {
        if (res.data.code === 200) {
          const token = res.data.data.token
          this.globalData.token = token
          wx.setStorageSync('token', token)
          callback && callback(true)
        } else {
          callback && callback(false, res.data.message)
        }
      },
      fail: () => {
        callback && callback(false, '网络错误')
      }
    })
  }
})
