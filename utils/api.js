// API接口封装
const BASE_URL = 'https://your-api-domain.com/api'

// 请求拦截器
const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token')
    
    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        if (res.data.code === 200) {
          resolve(res.data)
        } else if (res.data.code === 401) {
          // Token过期，跳转登录
          wx.reLaunch({ url: '/pages/login/login' })
          reject(res.data)
        } else {
          wx.showToast({
            title: res.data.message || '请求失败',
            icon: 'none'
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络错误',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

// API接口列表
module.exports = {
  // 登录相关
  login: (data) => request({ url: '/login', method: 'POST', data }),
  sendSms: (data) => request({ url: '/sms/send', method: 'POST', data }),
  
  // 用户相关
  getUserInfo: () => request({ url: '/user/info' }),
  updateUserInfo: (data) => request({ url: '/user/update', method: 'POST', data }),
  
  // 作文相关
  uploadEssay: (data) => request({ url: '/essay/upload', method: 'POST', data }),
  getEssayList: (params) => request({ url: '/essay/list', data: params }),
  getEssayDetail: (id) => request({ url: `/essay/detail/${id}` }),
  deleteEssay: (id) => request({ url: `/essay/delete/${id}`, method: 'DELETE' }),
  
  // 批改相关
  correctEssay: (data) => request({ url: '/essay/correct', method: 'POST', data }),
  getCorrectionResult: (id) => request({ url: `/essay/correction/${id}` }),
  
  // 优秀作文
  getExcellentEssays: (params) => request({ url: '/excellent/list', data: params }),
  getExcellentDetail: (id) => request({ url: `/excellent/detail/${id}` }),
  likeEssay: (id) => request({ url: `/excellent/like/${id}`, method: 'POST' }),
  
  // 积分相关
  getPointsRecords: (params) => request({ url: '/points/records', data: params }),
  checkIn: () => request({ url: '/points/checkin', method: 'POST' }),
  getTasks: () => request({ url: '/points/tasks' })
}
