const app = getApp()

Page({
  data: {
    phone: '',
    code: '',
    countdown: 0,
    loading: false
  },

  onLoad() {
    // 检查是否已登录
    if (app.globalData.token) {
      wx.switchTab({
        url: '/pages/index/index'
      })
    }
  },

  // 输入手机号
  onPhoneInput(e) {
    this.setData({
      phone: e.detail.value
    })
  },

  // 输入验证码
  onCodeInput(e) {
    this.setData({
      code: e.detail.value
    })
  },

  // 验证手机号格式
  isValidPhone(phone) {
    return /^1[3-9]\d{9}$/.test(phone)
  },

  // 发送验证码
  sendCode() {
    const { phone, countdown } = this.data
    
    if (countdown > 0) return
    
    if (!this.isValidPhone(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    // 模拟发送验证码
    wx.showLoading({ title: '发送中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '验证码已发送',
        icon: 'success'
      })
      
      // 开始倒计时
      this.setData({ countdown: 60 })
      this.startCountdown()
    }, 1000)

    // 实际项目中调用API
    // wx.request({
    //   url: 'https://your-api-domain.com/api/sms/send',
    //   method: 'POST',
    //   data: { phone },
    //   success: (res) => {
    //     if (res.data.code === 200) {
    //       wx.showToast({ title: '验证码已发送', icon: 'success' })
    //       this.setData({ countdown: 60 })
    //       this.startCountdown()
    //     }
    //   }
    // })
  },

  // 倒计时
  startCountdown() {
    const timer = setInterval(() => {
      const countdown = this.data.countdown - 1
      this.setData({ countdown })
      
      if (countdown <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  },

  // 登录
  onLogin() {
    const { phone, code } = this.data
    
    if (!this.isValidPhone(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    if (code.length !== 6) {
      wx.showToast({
        title: '请输入6位验证码',
        icon: 'none'
      })
      return
    }

    this.setData({ loading: true })

    // 模拟登录
    setTimeout(() => {
      this.setData({ loading: false })
      
      // 保存登录状态
      const mockToken = 'mock_token_' + Date.now()
      app.globalData.token = mockToken
      wx.setStorageSync('token', mockToken)
      
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        })
      }, 1500)
    }, 1500)

    // 实际项目中调用API
    // app.login(phone, code, (success, message) => {
    //   this.setData({ loading: false })
    //   if (success) {
    //     wx.showToast({ title: '登录成功', icon: 'success' })
    //     setTimeout(() => {
    //       wx.switchTab({ url: '/pages/index/index' })
    //     }, 1500)
    //   } else {
    //     wx.showToast({ title: message || '登录失败', icon: 'none' })
    //   }
    // })
  }
})
