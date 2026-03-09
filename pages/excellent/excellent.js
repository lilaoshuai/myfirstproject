Page({
  data: {
    categories: ['全部', '记叙文', '议论文', '说明文', '应用文'],
    activeCategory: 0,
    essays: [],
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    pageSize: 20,
    loading: false
  },

  onLoad() {
    this.loadData()
  },

  // 加载数据
  loadData() {
    this.setData({ loading: true })

    // 模拟数据
    setTimeout(() => {
      const essays = this.generateMockData()
      this.setData({
        essays: essays.list,
        totalPages: essays.totalPages,
        totalItems: essays.totalItems,
        loading: false
      })
    }, 500)
  },

  // 生成模拟数据
  generateMockData() {
    const list = []
    const titles = [
      { title: '那一刻，我长大了', author: '小明', grade: '六年级' },
      { title: '难忘的小学生活', author: '小红', grade: '六年级' },
      { title: '读书的乐趣', author: '小华', grade: '五年级' },
      { title: '家乡的四季', author: '小丽', grade: '四年级' },
      { title: '一次难忘的旅行', author: '小刚', grade: '五年级' },
      { title: '我的老师', author: '小美', grade: '六年级' },
      { title: '科技改变生活', author: '小杰', grade: '初中' },
      { title: '保护环境，从我做起', author: '小芳', grade: '初中' }
    ]

    const totalItems = 45
    const totalPages = Math.ceil(totalItems / this.data.pageSize)

    for (let i = 0; i < this.data.pageSize; i++) {
      const index = (this.data.currentPage - 1) * this.data.pageSize + i
      if (index >= totalItems) break

      const item = titles[index % titles.length]
      list.push({
        id: index + 1,
        title: item.title,
        author: item.author,
        grade: item.grade,
        score: Math.floor(Math.random() * 10) + 90,
        excerpt: '这篇文章立意深刻，语言优美，结构严谨。作者通过细腻的笔触，生动地描绘了...',
        views: Math.floor(Math.random() * 1000) + 100,
        likes: Math.floor(Math.random() * 200) + 20,
        tags: ['优秀范文', '高分作文']
      })
    }

    return { list, totalPages, totalItems }
  },

  // 切换分类
  onCategoryChange(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      activeCategory: index,
      currentPage: 1
    }, () => {
      this.loadData()
    })
  },

  // 页码改变
  onPageChange(e) {
    const page = e.detail.page
    this.setData({ currentPage: page }, () => {
      this.loadData()
      wx.pageScrollTo({ scrollTop: 0, duration: 300 })
    })
  },

  // 查看详情
  onViewDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/excellent/detail?id=${id}`
    })
  },

  // 点赞
  onLike(e) {
    const id = e.currentTarget.dataset.id
    const essays = this.data.essays.map(item => {
      if (item.id === id) {
        return { ...item, likes: item.likes + 1, liked: true }
      }
      return item
    })
    this.setData({ essays })
    
    wx.showToast({
      title: '点赞成功',
      icon: 'success'
    })
  }
})
