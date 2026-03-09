const app = getApp()

Page({
  data: {
    essayId: null,
    type: '',
    hasEssayData: false,
    essay: {
      title: '我的家乡',
      content: '我的家乡是一个美丽的小山村，那里有青山绿水，空气清新。春天，漫山遍野的野花竞相开放，红的、黄的、紫的，五彩缤纷。夏天，清澈的小溪里，鱼儿欢快地游来游去。秋天，金黄的稻田一望无际，农民伯伯忙着收割。冬天，白雪皑皑，整个村庄银装素裹。\n\n我爱我的家乡，爱它的山山水水，更爱那里勤劳善良的人们。无论我走到哪里，家乡永远是我心中最美的地方。'
    },
    correction: null,
    loading: false,
    reading: false,
    activeTab: 'overall',
    tabs: [
      { key: 'overall', name: '总体评价' },
      { key: 'content', name: '内容立意' },
      { key: 'language', name: '语言表达' },
      { key: 'structure', name: '文章结构' }
    ]
  },

  onLoad(options) {
    console.log('=== correction onLoad ===')
    console.log('options:', options)
    console.log('options.data:', options.data)
    
    if (options.data) {
      try {
        const decodedData = decodeURIComponent(options.data)
        console.log('decodedData:', decodedData)
        
        const essayData = JSON.parse(decodedData)
        console.log('essayData:', essayData)
        
        this.setData({
          essay: {
            title: essayData.title,
            content: essayData.content
          },
          essayId: essayData.timestamp || Date.now(),
          type: '',
          hasEssayData: true
        })
        
        console.log('数据设置成功:', this.data.essay)
        
        wx.showToast({
          title: '作文加载成功',
          icon: 'success'
        })
      } catch (e) {
        console.error('解析数据失败:', e)
        this.loadDefaultEssay()
      }
    } else if (options.id) {
      console.log('没有 options.data，使用 id 加载')
      this.setData({
        essayId: options.id,
        type: options.type || ''
      })
      if (options.type === 'detail') {
        this.loadCorrectionResult()
      }
    } else {
      console.log('没有参数，加载默认样本')
      this.loadDefaultEssay()
    }
  },

  loadDefaultEssay() {
    this.setData({
      essay: {
        title: '我的家乡',
        content: '我的家乡是一个美丽的小山村，那里有青山绿水，空气清新。春天，漫山遍野的野花竞相开放，红的、黄的、紫的，五彩缤纷。夏天，清澈的小溪里，鱼儿欢快地游来游去。秋天，金黄的稻田一望无际，农民伯伯忙着收割。冬天，白雪皑皑，整个村庄银装素裹。\n\n我爱我的家乡，爱它的山山水水，更爱那里勤劳善良的人们。无论我走到哪里，家乡永远是我心中最美的地方。'
      },
      hasEssayData: false
    })
  },

  loadCorrectionResult() {
    this.setData({
      correction: {
        score: 85,
        overallComment: '这篇作文情感真挚，描写生动，能够抓住家乡四季的特点进行描写，展现了作者对家乡的热爱之情。但在文章结构和语言表达上还有提升空间。',
        dimensions: {
          content: { score: 90, comment: '内容充实，立意明确，情感真挚，能够表达对家乡的深厚感情。' },
          language: { score: 82, comment: '语言流畅，描写生动，但部分词语使用不够准确，修辞手法可以更加丰富。' },
          structure: { score: 80, comment: '结构基本完整，按照春夏秋冬的顺序描写，但段落之间的过渡不够自然，结尾略显仓促。' }
        },
        suggestions: [
          '增加细节描写，让画面更加生动具体',
          '注意段落之间的过渡，使用过渡句连接',
          '丰富修辞手法，如比喻、拟人、排比等',
          '结尾可以进一步深化主题，升华情感'
        ],
        goodSentences: [
          '春天，漫山遍野的野花竞相开放，红的、黄的、紫的，五彩缤纷。',
          '无论我走到哪里，家乡永远是我心中最美的地方。'
        ],
        errors: [
          { type: '字词', original: '竟相', suggestion: '竞相', explanation: '应为"竞相"，表示互相争着做某事' }
        ]
      }
    })
  },

  onCorrect() {
    this.setData({ loading: true })

    setTimeout(() => {
      this.setData({ loading: false })
      this.loadCorrectionResult()
      
      wx.showToast({
        title: '批改完成',
        icon: 'success'
      })

      const app = getApp()
      app.globalData.points = (app.globalData.points || 0) - 10
    }, 3000)
  },

  onTabChange(e) {
    const key = e.currentTarget.dataset.key
    this.setData({ activeTab: key })
  },

  onRead() {
    const { reading, essay } = this.data

    if (reading) {
      wx.stopBackgroundAudio()
      this.setData({ reading: false })
    } else {
      this.speakText(essay.content)
    }
  },

  speakText(text) {
    wx.showLoading({ title: '准备朗读...' })

    setTimeout(() => {
      wx.hideLoading()
      this.setData({ reading: true })

      setTimeout(() => {
        this.setData({ reading: false })
      }, 10000)
    }, 1000)
  },

  onShare() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  onShareAppMessage() {
    return {
      title: `我的作文得了${this.data.correction?.score || 0}分，快来看看吧！`,
      path: `/pages/correction/correction?id=${this.data.essayId}&type=detail`,
      imageUrl: '/images/share-correction.png'
    }
  },

  onSave() {
    wx.showToast({
      title: '已保存到相册',
      icon: 'success'
    })
  },

  onRecorrect() {
    wx.showModal({
      title: '提示',
      content: '重新批改需要消耗10积分，确定继续吗？',
      success: (res) => {
        if (res.confirm) {
          this.onCorrect()
        }
      }
    })
  }
})
