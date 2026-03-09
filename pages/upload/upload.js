Page({
  data: {
    title: '',
    content: '',
    images: [],
    uploadType: '',
    loading: false,
    wordCount: 0,
    isRecognizing: false,
    isCorrecting: false,
    recognizedText: '',
    correctionResult: null
  },

  onTitleInput(e) {
    this.setData({
      title: e.detail.value
    })
  },

  onContentInput(e) {
    const content = e.detail.value
    this.setData({
      content,
      wordCount: this.countWords(content)
    })
  },

  countWords(text) {
    return text.replace(/\s/g, '').length
  },

  selectType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ uploadType: type })

    if (type === 'photo') {
      this.chooseImage()
    } else if (type === 'document') {
      this.chooseDocument()
    }
  },

  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({
          images: [tempFilePath]
        })
        this.recognizeImage(tempFilePath)
      }
    })
  },

  chooseDocument() {
    wx.showActionSheet({
      itemList: ['从聊天记录选择', '从文件助手选择'],
      success: (res) => {
        wx.showToast({
          title: '功能开发中',
          icon: 'none'
        })
      }
    })
  },

  previewImage(e) {
    const url = e.currentTarget.dataset.url
    wx.previewImage({
      current: url,
      urls: this.data.images
    })
  },

  deleteImage(e) {
    this.setData({ 
      images: [],
      recognizedText: '',
      content: ''
    })
  },

  recognizeImage(imagePath) {
    this.setData({ isRecognizing: true })
    
    wx.showLoading({
      title: '识别文字中...',
      mask: true
    })

    this.getBaiduAccessToken().then(token => {
      return this.imageToBase64(imagePath).then(base64 => {
        return this.callBaiduOCR(base64, token)
      })
    }).then(result => {
      const text = result.words_result.map(w => w.words).join('\n')
      
      this.setData({
        recognizedText: text,
        content: text,
        wordCount: this.countWords(text),
        isRecognizing: false
      })
      
      wx.hideLoading()
      wx.showToast({
        title: `识别成功，共${result.words_result_num}行`,
        icon: 'none'
      })
      
      this.startAICorrection(text)
      
    }).catch(err => {
      console.error('OCR识别失败:', err)
      this.setData({ isRecognizing: false })
      wx.hideLoading()
      wx.showToast({
        title: '识别失败，请手动输入',
        icon: 'none'
      })
    })
  },

  getBaiduAccessToken() {
    return new Promise((resolve, reject) => {
      const API_KEY = 'PU1djGNfkNDgTVpkEwChK9R7'
      const SECRET_KEY = 'ZBYv56Wnu2I6FXv4FbOrP91TDKcHJfyB'
      
      wx.request({
        url: `https://aip.baidubce.com/oauth/2.0/token?grant_type=client_credentials&client_id=${API_KEY}&client_secret=${SECRET_KEY}`,
        method: 'POST',
        success: (res) => {
          if (res.data.access_token) {
            resolve(res.data.access_token)
          } else {
            reject(new Error('获取token失败'))
          }
        },
        fail: reject
      })
    })
  },

  imageToBase64(filePath) {
    return new Promise((resolve, reject) => {
      wx.getFileSystemManager().readFile({
        filePath: filePath,
        encoding: 'base64',
        success: (res) => {
          resolve(res.data)
        },
        fail: reject
      })
    })
  },

  callBaiduOCR(base64, accessToken) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: `https://aip.baidubce.com/rest/2.0/ocr/v1/general_basic?access_token=${accessToken}`,
        method: 'POST',
        header: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: {
          image: base64,
          language_type: 'CHN_ENG'
        },
        success: (res) => {
          if (res.data.words_result && res.data.words_result.length > 0) {
            resolve(res.data)
          } else {
            reject(new Error('未识别到文字'))
          }
        },
        fail: reject
      })
    })
  },

  startAICorrection(essayText) {
    wx.showModal({
      title: '文字识别成功',
      content: '已识别出作文内容，请检查并修改后提交。AI批改功能需要配置通义千问API Key后启用。',
      showCancel: false
    })
  },

  onSubmit() {
    const { title, content, images } = this.data

    if (!title.trim()) {
      wx.showToast({
        title: '请输入作文标题',
        icon: 'none'
      })
      return
    }

    if (!content.trim() && images.length === 0) {
      wx.showToast({
        title: '请输入作文内容或上传图片',
        icon: 'none'
      })
      return
    }

    const essayData = {
      title: title,
      content: content,
      wordCount: this.data.wordCount,
      images: images,
      timestamp: Date.now()
    }

    const encodedData = encodeURIComponent(JSON.stringify(essayData))

    this.setData({ loading: true })

    setTimeout(() => {
      this.setData({ loading: false })
      
      wx.showToast({
        title: '上传成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.navigateTo({
          url: `/pages/correction/correction?data=${encodedData}`
        })
      }, 1500)
    }, 1000)
  },

  onCancel() {
    wx.navigateBack()
  }
})
