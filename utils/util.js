// 工具函数

// 格式化日期
const formatDate = (date, format = 'YYYY-MM-DD') => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hour = String(d.getHours()).padStart(2, '0')
  const minute = String(d.getMinutes()).padStart(2, '0')
  const second = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hour)
    .replace('mm', minute)
    .replace('ss', second)
}

// 防抖函数
const debounce = (fn, delay = 300) => {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

// 节流函数
const throttle = (fn, interval = 300) => {
  let lastTime = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastTime >= interval) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

// 验证手机号
const isValidPhone = (phone) => {
  return /^1[3-9]\d{9}$/.test(phone)
}

// 计算字数
const countWords = (text) => {
  return text.replace(/\s/g, '').length
}

// 评分等级
const getScoreLevel = (score) => {
  if (score >= 90) return { level: '优秀', color: '#52C41A' }
  if (score >= 80) return { level: '良好', color: '#4A90D9' }
  if (score >= 70) return { level: '中等', color: '#FAAD14' }
  if (score >= 60) return { level: '及格', color: '#FA8C16' }
  return { level: '不及格', color: '#FF4D4F' }
}

module.exports = {
  formatDate,
  debounce,
  throttle,
  isValidPhone,
  countWords,
  getScoreLevel
}
