const app = getApp()

Page({
  data: {
    userInfo: null,
    points: 0,
    recentList: [
      {
        id: 1,
        title: '我的家乡',
        content: '我的家乡是一个美丽的小山村，那里有青山绿水，空气清新...',
        date: '2024-03-08',
        score: 85,
        status: '已批改'
      },
      {
        id: 2,
        title: '难忘的一件事',
        content: '那是一个阳光明媚的下午，我和朋友们一起去公园玩耍...',
        date: '2024-03-05',
        score: 92,
        status: '已批改'
      }
    ]
  },

  onLoad() {
    this.setData({
      userInfo: app.globalData.userInfo,
      points: app.globalData.points
    })
  },

  onShow() {
    this.setData({
      points: app.globalData.points
    })
  },

  // 上传作文
  onUpload() {
    wx.navigateTo({
      url: '/pages/upload/upload'
    })
  },

  // 查看历史
  onHistory() {
    wx.navigateTo({
      url: '/pages/history/history'
    })
  },

  // 一键批改
  onCorrect(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/correction/correction?id=${id}`
    })
  },

  // 分享功能
  onShare() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  // 分享给好友
  onShareAppMessage() {
    return {
      title: 'AI作文批改 - 让写作更简单',
      path: '/pages/index/index',
      imageUrl: '/images/share.png'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: 'AI作文批改 - 智能批改，精准提分',
      query: 'from=timeline'
    }
  },

  // 查看详情
  onViewDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/correction/correction?id=${id}&type=detail`
    })
  }
})
