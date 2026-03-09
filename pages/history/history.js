Page({
  data: {
    list: [],
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    pageSize: 20,
    loading: false,
    refreshing: false,
    correctedCount: 0,
    averageScore: 0
  },

  onLoad() {
    this.loadData()
  },

  // 加载数据
  loadData() {
    this.setData({ loading: true })

    // 模拟数据
    const mockData = this.generateMockData()
    
    setTimeout(() => {
      const stats = this.calculateStats(mockData.list)
      this.setData({
        list: mockData.list,
        totalPages: mockData.totalPages,
        totalItems: mockData.totalItems,
        correctedCount: stats.correctedCount,
        averageScore: stats.averageScore,
        loading: false,
        refreshing: false
      })
    }, 500)

    // 实际项目中调用API
    // wx.request({
    //   url: `https://your-api-domain.com/api/essay/history?page=${this.data.currentPage}&size=${this.data.pageSize}`,
    //   header: {
    //     'Authorization': 'Bearer ' + getApp().globalData.token
    //   },
    //   success: (res) => {
    //     if (res.data.code === 200) {
    //       this.setData({
    //         list: res.data.data.list,
    //         totalPages: res.data.data.totalPages,
    //         totalItems: res.data.data.total,
    //         loading: false,
    //         refreshing: false
    //       })
    //     }
    //   }
    // })
  },

  // 生成模拟数据
  generateMockData() {
    const list = []
    const totalItems = 65
    const totalPages = Math.ceil(totalItems / this.data.pageSize)

    for (let i = 0; i < this.data.pageSize; i++) {
      const index = (this.data.currentPage - 1) * this.data.pageSize + i
      if (index >= totalItems) break

      const titles = ['我的家乡', '难忘的一件事', '我的理想', '春天的景色', '一次旅行', '我的老师', '读书的乐趣', '环保从我做起']
      const contents = [
        '我的家乡是一个美丽的小山村，那里有青山绿水，空气清新，人们热情好客...',
        '那是一个阳光明媚的下午，我和朋友们一起去公园玩耍，发生了许多有趣的事情...',
        '每个人都有自己的理想，我的理想是成为一名医生，帮助更多的人...',
        '春天来了，万物复苏，大地一片生机勃勃的景象...'
      ]

      list.push({
        id: index + 1,
        title: titles[index % titles.length] + (index > 7 ? ` (${Math.floor(index / 8) + 1})` : ''),
        content: contents[index % contents.length],
        date: this.getDateString(index),
        score: Math.floor(Math.random() * 20) + 80,
        status: Math.random() > 0.3 ? '已批改' : '批改中'
      })
    }

    return { list, totalPages, totalItems }
  },

  // 计算统计数据
  calculateStats(list) {
    const correctedCount = list.filter(item => item.status === '已批改').length
    const averageScore = list.length > 0 
      ? Math.round(list.reduce((sum, item) => sum + item.score, 0) / list.length)
      : 0
    return { correctedCount, averageScore }
  },

  // 获取日期字符串
  getDateString(daysAgo) {
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  },

  // 页码改变
  onPageChange(e) {
    const page = e.detail.page
    this.setData({ currentPage: page }, () => {
      this.loadData()
      // 滚动到顶部
      wx.pageScrollTo({ scrollTop: 0, duration: 300 })
    })
  },

  // 下拉刷新
  onRefresh() {
    this.setData({
      currentPage: 1,
      refreshing: true
    }, () => {
      this.loadData()
    })
  },

  // 查看详情
  onViewDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/correction/correction?id=${id}&type=detail`
    })
  },

  // 一键批改
  onCorrect(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/correction/correction?id=${id}`
    })
  },

  // 删除记录
  onDelete(e) {
    const id = e.currentTarget.dataset.id
    
    wx.showModal({
      title: '提示',
      content: '确定要删除这条记录吗？',
      confirmColor: '#F5222D',
      success: (res) => {
        if (res.confirm) {
          // 模拟删除
          const list = this.data.list.filter(item => item.id !== id)
          this.setData({ list })
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  }
})
