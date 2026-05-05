const { generateContent, getFallbackContent } = require('../../utils/ai-api.js')

Page({
  data: {
    subCategoryId: '',
    subCategoryName: '',
    content: '',
    loading: true,
    error: false,
    errorMsg: '',
    canRetry: true
  },

  onLoad(options) {
    const { subCategoryId, subCategoryName, prompt } = options

    wx.setNavigationBarTitle({ title: subCategoryName || '内容生成' })

    this.setData({
      subCategoryId,
      subCategoryName: subCategoryName || '内容生成',
      prompt: decodeURIComponent(prompt || '')
    })

    this.generateNewContent()
  },

  /**
   * 生成新内容
   */
  async generateNewContent() {
    this.setData({ loading: true, error: false, content: '' })

    try {
      // 尝试通过云函数生成内容
      const content = await generateContent(this.data.prompt)
      this.setData({ content, loading: false })
    } catch (err) {
      console.error('AI生成失败:', err)
      // 降级：使用备用内容
      const fallback = getFallbackContent(this.data.subCategoryId)
      this.setData({
        content: fallback,
        loading: false,
        error: false // 降级内容也正常显示，不标记为错误
      })
    }
  },

  /**
   * 再来一个（重新生成）
   */
  onTapRegenerate() {
    this.generateNewContent()
  },

  /**
   * 重试（仅在错误状态下使用）
   */
  onTapRetry() {
    this.generateNewContent()
  },

  /**
   * 返回首页
   */
  onTapGoHome() {
    wx.reLaunch({ url: '/pages/index/index' })
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: `春风知我意 - ${this.data.subCategoryName}`,
      path: '/pages/index/index'
    }
  }
})
