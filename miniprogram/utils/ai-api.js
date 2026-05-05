/**
 * AI 接口调用工具
 * 支持云函数代理和直接调用两种模式
 */

const API_CONFIG = {
  // AI 接口配置 - 使用智谱GLM免费接口
  baseUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
  model: 'glm-4-flash',
  // API Key 需要在云函数中安全使用
  // 直接调用模式仅用于开发调试
  timeout: 15000,
  maxRetries: 2
}

/**
 * 通过云函数调用 AI 接口（推荐）
 * @param {string} prompt 提示词
 * @returns {Promise<string>} 生成的内容
 */
function generateByCloudFunction(prompt) {
  return new Promise((resolve, reject) => {
    wx.cloud.callFunction({
      name: 'generateContent',
      data: { prompt },
      success: res => {
        if (res.result && res.result.success) {
          resolve(res.result.content)
        } else {
          reject(new Error(res.result ? res.result.error : '云函数调用失败'))
        }
      },
      fail: err => {
        reject(new Error('云函数调用失败: ' + err.errMsg))
      }
    })
  })
}

/**
 * 直接调用 AI 接口（仅开发调试用）
 * 生产环境请使用云函数代理
 * @param {string} prompt 提示词
 * @param {string} apiKey API密钥
 * @returns {Promise<string>} 生成的内容
 */
function generateDirect(prompt, apiKey) {
  return new Promise((resolve, reject) => {
    if (!apiKey) {
      reject(new Error('API Key 未配置'))
      return
    }

    wx.request({
      url: API_CONFIG.baseUrl,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      data: {
        model: API_CONFIG.model,
        messages: [
          {
            role: 'system',
            content: '你是一个有趣的内容生成助手，请按照用户要求生成有趣、简短的内容。直接输出内容，不要加任何前缀说明。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.9,
        max_tokens: 200
      },
      timeout: API_CONFIG.timeout,
      success: res => {
        if (res.statusCode === 200 && res.data && res.data.choices) {
          const content = res.data.choices[0].message.content.trim()
          resolve(content)
        } else {
          reject(new Error('AI接口返回异常'))
        }
      },
      fail: err => {
        reject(new Error('网络请求失败: ' + err.errMsg))
      }
    })
  })
}

/**
 * 生成内容（自动选择调用方式）
 * @param {string} prompt 提示词
 * @param {Object} options 可选配置
 * @param {string} options.apiKey 直接调用时的API密钥
 * @param {boolean} options.useCloud 是否使用云函数（默认自动检测）
 * @returns {Promise<string>} 生成的内容
 */
async function generateContent(prompt, options = {}) {
  const { apiKey, useCloud } = options
  let lastError = null

  // 如果明确指定使用云函数，或者未提供 apiKey，尝试云函数
  if (useCloud !== false && !apiKey) {
    try {
      return await generateByCloudFunction(prompt)
    } catch (err) {
      lastError = err
      // 云函数失败，如果未明确禁用直接调用则继续尝试
      if (useCloud === true) {
        throw lastError
      }
    }
  }

  // 直接调用模式
  if (apiKey) {
    for (let i = 0; i <= API_CONFIG.maxRetries; i++) {
      try {
        return await generateDirect(prompt, apiKey)
      } catch (err) {
        lastError = err
        if (i < API_CONFIG.maxRetries) {
          // 等待一段时间后重试
          await new Promise(r => setTimeout(r, 1000 * (i + 1)))
        }
      }
    }
  }

  throw lastError || new Error('无法生成内容：未配置API Key且云函数不可用')
}

/**
 * 获取备用内容（AI接口完全不可用时的降级方案）
 * @param {string} subCategoryId 二级分类ID
 * @returns {string} 备用内容
 */
function getFallbackContent(subCategoryId) {
  const fallbacks = {
    random_recipe: '试试番茄炒蛋吧！两个番茄三个蛋，简单又下饭~',
    weird_food: '老干妈配冰淇淋，辣与甜的碰撞，你敢试试吗？',
    food_trivia: '你知道吗？蜂蜜是唯一不会变质的食物，考古学家曾发现3000年前的蜂蜜依然可以食用！',
    game_recommend: '试试《纪念碑谷》吧，视觉错觉解谜，美到窒息~',
    game_trivia: '你知道吗？《俄罗斯方块》最初是由一位苏联程序员在1984年创造的！',
    mini_game_idea: '用手边的杯子玩叠叠乐，看谁能在10秒内叠最高！',
    city_explore: '去城市的老街区走走吧，那里总有意想不到的小店和故事~',
    outdoor_activity: '带上相机去公园拍落叶，看谁拍的形状最有趣！',
    photo_spot: '侧身回眸，手轻触发梢，夕阳余晖下定格温柔~',
    riddle: '什么东西越洗越脏？答案：水',
    love_words: '你今天有点怪，怪可爱的~',
    short_story: '他每天给她写一封信，她一封都没回。搬家那天她打开抽屉，里面整整齐齐放着他所有的信，每封都被读过无数遍。',
    healing_quote: '慢慢来，一切都来得及~',
    cold_joke: '为什么数学书总是很忧伤？因为它有太多问题了。',
    brain_teaser: '什么东西有头无脚？答案：砖头',
    funny_quote: '今天的我，比昨天更穷了~',
    fun_quiz: '蜗牛有多少颗牙齿？答案：约25000颗，是世界上牙齿最多的动物！'
  }
  return fallbacks[subCategoryId] || '春风带来新灵感，稍后再来看看吧~'
}

module.exports = {
  generateContent,
  getFallbackContent,
  API_CONFIG
}
