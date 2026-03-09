const app = getApp()

Page({
  data: {
    points: 0,
    todayCheckIn: false,
    records: [],
    tasks: [
      {
        id: 1,
        name: '每日签到',
        desc: '每日签到领取积分',
        points: 5,
        completed: false,
        icon: '📅'
      },
      {
        id: 2,
        name: '上传作文',
        desc: '成功上传一篇作文',
        points: 10,
        completed: true,
        icon: '📝'
      },
      {
        id: 3,
        name: '一键批改',
        desc: '完成一次作文批改',
        points: 10,
        completed: true,
        icon: '🤖'
      },
      {
        id: 4,
        name: '分享好友',
        desc: '分享给好友或朋友圈',
        points: 20,
        completed: false,
        icon: '🔗'
      },
      {
        id: 5,
        name: '阅读优秀作文',
        desc: '阅读3篇优秀范文',
        points: 5,
        completed: false,
        icon: '📖'
      }
    ],
    currentPage: 1,
    totalPages: 1,
    pageSize: 20
  },

  onLoad() {
    this.setData({
      points: app.globalData.points || 1280
    })
    this.loadRecords()
  },

  // 加载积分记录
  loadRecords() {
    // 模拟记录数据
    const records = [
      { id: 1, type: 'income', title: '每日签到', points: 5, date: '2024-03-08 09:30' },
      { id: 2, type: 'expense', title: '作文批改', points: -10, date: '2024-03-07 15:20' },
      { id: 3, type: 'income', title: '上传作文', points: 10, date: '2024-03-07 14:10' },
      { id: 4, type: 'income', title: '分享好友', points: 20, date: '2024-03-06 10:00' },
      { id: 5, type: 'expense', title: '作文批改', points: -10, date: '2024-03-05 16:45' },
      { id: 6, type: 'income', title: '每日签到', points: 5, date: '2024-03-05 08:30' },
      { id: 7, type: 'income', title: '一键批改', points: 10, date: '2024-03-04 19:20' },
      { id: 8, type: 'expense', title: '作文批改', points: -10, date: '2024-03-03 11:30' },
      { id: 9, type: 'income', title: '每日签到', points: 5, date: '2024-03-02 09:00' },
      { id: 10, type: 'income', title: '上传作文', points: 10, date: '2024-03-01 14:30' }
    ]

    this.setData({
      records,
      totalPages: 3
    })
  },

  // 签到
  onCheckIn() {
    if (this.data.todayCheckIn) {
      wx.showToast({
        title: '今日已签到',
        icon: 'none'
      })
      return
    }

    // 更新积分
    const points = this.data.points + 5
    app.globalData.points = points
    
    this.setData({
      points,
      todayCheckIn: true,
      'tasks[0].completed': true
    })

    wx.showToast({
      title: '签到成功 +5',
      icon: 'success'
    })
  },

  // 完成任务
  onCompleteTask(e) {
    const id = e.currentTarget.dataset.id
    const task = this.data.tasks.find(t => t.id === id)
    
    if (task.completed) {
      wx.showToast({
        title: '任务已完成',
        icon: 'none'
      })
      return
    }

    // 根据任务类型执行相应操作
    switch (id) {
      case 4: // 分享
        wx.showShareMenu({
          withShareTicket: true,
          menus: ['shareAppMessage', 'shareTimeline']
        })
        break
      default:
        wx.showToast({
          title: '请先完成任务',
          icon: 'none'
        })
    }
  },

  // 页码改变
  onPageChange(e) {
    const page = e.detail.page
    this.setData({ currentPage: page })
    // 加载对应页的数据
    wx.pageScrollTo({ scrollTop: 0, duration: 300 })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: 'AI作文批改 - 让写作更简单',
      path: '/pages/index/index'
    }
  }
})
