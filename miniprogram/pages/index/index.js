const optionsData = require('../../data/options.js')
const { shuffleWithAntiRepeat } = require('../../utils/shuffle.js')

Page({
  data: {
    categories: [],
    lastCategories: [],
    motto: '',
    mottos: [
      '今天想做点什么？',
      '让春风给你指个方向~',
      '随便选一个，总会有惊喜',
      '跟着感觉走~',
      '点一个看看？'
    ]
  },

  onLoad() {
    this.setData({ motto: this.data.mottos[Math.floor(Math.random() * this.data.mottos.length)] })
    this.refreshCategories()
  },

  onShow() {
    // 每次显示时刷新选项顺序
    this.refreshCategories()
  },

  /**
   * 刷新一级选项（随机洗牌）
   */
  refreshCategories() {
    const lastCategories = this.data.categories.length > 0 ? this.data.categories : []
    const shuffled = shuffleWithAntiRepeat(optionsData.categories, lastCategories)
    this.setData({
      categories: shuffled,
      lastCategories: lastCategories
    })
  },

  /**
   * 点击一级选项
   */
  onTapCategory(e) {
    const { id } = e.currentTarget.dataset
    const category = optionsData.categories.find(c => c.id === id)
    if (!category) return

    wx.navigateTo({
      url: `/pages/category/category?categoryId=${id}&categoryName=${category.name}`
    })
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.refreshCategories()
    this.setData({ motto: this.data.mottos[Math.floor(Math.random() * this.data.mottos.length)] })
    wx.stopPullDownRefresh()
  },

  /**
   * 换一批
   */
  onTapRefresh() {
    this.refreshCategories()
    this.setData({ motto: this.data.mottos[Math.floor(Math.random() * this.data.mottos.length)] })
  }
})
