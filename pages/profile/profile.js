const app = getApp()

Page({
  data: {
    userInfo: {
      nickname: '游客用户',
      phone: '138****8888',
      avatar: '',
      level: 1,
      exp: 45,
      nextLevelExp: 100
    },
    points: 0,
    stats: {
      totalEssays: 12,
      correctedEssays: 10,
      avgScore: 82,
      totalWords: 5600
    },
    menuList: [
      {
        icon: '💎',
        name: '我的积分',
        desc: '查看积分明细',
        path: '/pages/points/points'
      },
      {
        icon: '📚',
        name: '我的作文',
        desc: '管理我的作文',
        path: '/pages/history/history'
      },
      {
        icon: '⭐',
        name: '我的收藏',
        desc: '收藏的优秀范文',
        path: ''
      },
      {
        icon: '🎁',
        name: '积分商城',
        desc: '积分兑换好礼',
        path: '/pages/points/points'
      },
      {
        icon: '📢',
        name: '消息通知',
        desc: '查看系统消息',
        path: '',
        badge: 3
      },
      {
        icon: '❓',
        name: '帮助中心',
        desc: '使用指南与常见问题',
        path: ''
      },
      {
        icon: '⚙️',
        name: '设置',
        desc: '账号与安全设置',
        path: ''
      }
    ]
  },

  onLoad() {
    this.setData({
      userInfo: app.globalData.userInfo || this.data.userInfo,
      points: app.globalData.points || 0
    })
  },

  onShow() {
    this.setData({
      points: app.globalData.points || 0
    })
  },

  // 编辑资料
  onEditProfile() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 菜单点击
  onMenuTap(e) {
    const { path, name } = e.currentTarget.dataset
    
    if (!path) {
      wx.showToast({
        title: `${name}功能开发中`,
        icon: 'none'
      })
      return
    }

    if (path.includes('points')) {
      wx.navigateTo({ url: path })
    } else if (path.includes('history')) {
      wx.navigateTo({ url: path })
    } else {
      wx.navigateTo({ url: path })
    }
  },

  // 退出登录
  onLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除登录信息
          app.globalData.token = null
          app.globalData.userInfo = null
          wx.removeStorageSync('token')
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })

          setTimeout(() => {
            wx.reLaunch({
              url: '/pages/login/login'
            })
          }, 1500)
        }
      }
    })
  }
})
