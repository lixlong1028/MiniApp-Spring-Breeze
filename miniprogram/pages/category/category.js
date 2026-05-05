const optionsData = require('../../data/options.js')
const { shuffleWithAntiRepeat } = require('../../utils/shuffle.js')

Page({
  data: {
    categoryId: '',
    categoryName: '',
    category: null,
    subCategories: [],
    lastSubCategories: []
  },

  onLoad(options) {
    const { categoryId, categoryName } = options
    const category = optionsData.categories.find(c => c.id === categoryId)

    if (!category) {
      wx.showToast({ title: '参数错误', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
      return
    }

    wx.setNavigationBarTitle({ title: categoryName || category.name })

    const shuffled = shuffleWithAntiRepeat(category.subCategories, [])

    this.setData({
      categoryId,
      categoryName: categoryName || category.name,
      category,
      subCategories: shuffled
    })
  },

  /**
   * 刷新二级选项
   */
  refreshSubCategories() {
    if (!this.data.category) return
    const lastSubCategories = this.data.subCategories
    const shuffled = shuffleWithAntiRepeat(this.data.category.subCategories, lastSubCategories)
    this.setData({
      subCategories: shuffled,
      lastSubCategories: lastSubCategories
    })
  },

  /**
   * 点击二级选项
   */
  onTapSubCategory(e) {
    const { id } = e.currentTarget.dataset
    const sub = this.data.category.subCategories.find(s => s.id === id)
    if (!sub) return

    wx.navigateTo({
      url: `/pages/content/content?categoryId=${this.data.categoryId}&subCategoryId=${id}&subCategoryName=${sub.name}&prompt=${encodeURIComponent(sub.prompt)}`
    })
  },

  /**
   * 换一批
   */
  onTapRefresh() {
    this.refreshSubCategories()
  }
})
