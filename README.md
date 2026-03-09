# AI作文批改小程序

一个基于微信小程序开发的AI智能作文批改应用。

## 功能特性

### 用户模块
- 📱 手机号+验证码登录
- 👤 个人信息管理
- 💎 积分系统

### 作文模块
- 📝 支持文字输入、拍照上传、文档导入
- 🤖 AI一键智能批改
- 🔊 作文朗读功能
- 📊 多维度评分（内容、语言、结构）
- 💡 个性化改进建议

### 社交模块
- 📚 优秀作文库
- 🔗 分享好友/朋友圈
- 👍 点赞收藏

### 积分模块
- 📅 每日签到
- ✅ 任务系统
- 📜 积分明细

## 项目结构

```
├── app.js                 # 小程序入口
├── app.json               # 全局配置
├── app.wxss               # 全局样式
├── pages/                 # 页面目录
│   ├── login/            # 登录页
│   ├── index/            # 首页
│   ├── upload/           # 上传作文
│   ├── history/          # 历史记录
│   ├── correction/       # 批改页面
│   ├── excellent/        # 优秀作文
│   ├── profile/          # 个人中心
│   └── points/           # 积分页面
├── components/           # 组件目录
│   ├── button/          # 按钮组件
│   └── pagination/      # 分页组件
├── utils/               # 工具函数
│   ├── api.js          # API封装
│   └── util.js         # 工具函数
└── images/              # 图片资源
```

## 使用说明

1. 使用微信开发者工具打开项目
2. 在 `app.js` 中配置你的后端 API 地址
3. 修改 `app.json` 中的 `appid` 为你自己的小程序 AppID
4. 编译预览

## 技术栈

- 微信小程序原生开发
- WXML + WXSS + JavaScript
- 组件化开发

## 页面说明

### 登录页 (pages/login/login)
- 手机号输入验证
- 验证码倒计时
- 一键登录

### 首页 (pages/index/index)
- 用户信息展示
- 快捷操作入口
- 最近批改记录
- 分享功能

### 上传页 (pages/upload/upload)
- 文字输入
- 拍照上传
- 文档导入（预留）
- 字数统计

### 历史记录页 (pages/history/history)
- 批改记录列表
- 分页功能（每页20条）
- 统计信息展示
- 删除记录

### 批改页 (pages/correction/correction)
- 作文展示
- 一键批改
- 朗读功能
- 多维度评价
- 改进建议

### 优秀作文页 (pages/excellent/excellent)
- 分类浏览
- 作文列表
- 点赞功能
- 分页功能

### 个人中心 (pages/profile/profile)
- 用户信息
- 等级系统
- 数据统计
- 功能菜单

### 积分页 (pages/points/points)
- 积分展示
- 每日签到
- 任务系统
- 积分明细

## 组件说明

### Button 组件 (components/button)
- 支持多种类型：primary、default、danger、ghost
- 支持多种尺寸：large、normal、small
- 支持加载状态
- 支持禁用状态

### Pagination 分页组件 (components/pagination)
- 页码展示
- 上一页/下一页
- 省略号处理
- 样式参考Button组件

## 开发计划

- [ ] 接入真实 AI 批改 API
- [ ] 完善文档上传功能
- [ ] 添加语音朗读（TTS）
- [ ] 积分商城功能
- [ ] 消息推送功能

## License

MIT
