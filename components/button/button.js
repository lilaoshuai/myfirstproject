Component({
  properties: {
    // 按钮类型：primary, default, danger, ghost
    type: {
      type: String,
      value: 'primary'
    },
    // 按钮尺寸：large, normal, small
    size: {
      type: String,
      value: 'normal'
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      value: false
    },
    // 是否加载中
    loading: {
      type: Boolean,
      value: false
    },
    // 是否块级元素
    block: {
      type: Boolean,
      value: false
    },
    // 按钮文字
    text: {
      type: String,
      value: ''
    },
    // 自定义样式
    customStyle: {
      type: String,
      value: ''
    }
  },

  methods: {
    onTap(e) {
      if (this.properties.disabled || this.properties.loading) {
        return
      }
      this.triggerEvent('tap', e.detail)
    }
  }
})
