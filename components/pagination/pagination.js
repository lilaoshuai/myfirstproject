Component({
  properties: {
    // 当前页码
    current: {
      type: Number,
      value: 1
    },
    // 总页数
    total: {
      type: Number,
      value: 1
    },
    // 每页显示条数
    pageSize: {
      type: Number,
      value: 20
    },
    // 总条数
    totalItems: {
      type: Number,
      value: 0
    }
  },

  data: {
    pages: []
  },

  observers: {
    'current, total': function(current, total) {
      this.generatePages(current, total)
    }
  },

  lifetimes: {
    attached() {
      this.generatePages(this.data.current, this.data.total)
    }
  },

  methods: {
    // 生成页码数组
    generatePages(current, total) {
      if (total <= 0) {
        this.setData({ pages: [] })
        return
      }

      let pages = []
      const delta = 2 // 当前页码前后显示的页数

      // 计算显示的页码范围
      let start = Math.max(1, current - delta)
      let end = Math.min(total, current + delta)

      // 确保至少显示5个页码
      if (end - start < 4) {
        if (start === 1) {
          end = Math.min(total, start + 4)
        } else if (end === total) {
          start = Math.max(1, end - 4)
        }
      }

      // 添加首页
      if (start > 1) {
        pages.push({ type: 'page', value: 1 })
        if (start > 2) {
          pages.push({ type: 'ellipsis' })
        }
      }

      // 添加中间页码
      for (let i = start; i <= end; i++) {
        pages.push({ type: 'page', value: i })
      }

      // 添加末页
      if (end < total) {
        if (end < total - 1) {
          pages.push({ type: 'ellipsis' })
        }
        pages.push({ type: 'page', value: total })
      }

      this.setData({ pages })
    },

    // 点击页码
    onPageTap(e) {
      const page = e.currentTarget.dataset.page
      if (page !== this.data.current) {
        this.triggerEvent('change', { page })
      }
    },

    // 上一页
    onPrev() {
      if (this.data.current > 1) {
        this.triggerEvent('change', { page: this.data.current - 1 })
      }
    },

    // 下一页
    onNext() {
      if (this.data.current < this.data.total) {
        this.triggerEvent('change', { page: this.data.current + 1 })
      }
    }
  }
})
