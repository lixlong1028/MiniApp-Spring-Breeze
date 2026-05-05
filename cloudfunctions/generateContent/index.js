// 云函数：generateContent
// 代理调用AI接口，安全存储API Key
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

// 智谱GLM API配置
const API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'
const MODEL = 'glm-4-flash'
// API Key 存储在云函数环境变量中，请勿硬编码到代码中
const API_KEY = process.env.AI_API_KEY || ''

exports.main = async (event, context) => {
  const { prompt } = event

  if (!prompt) {
    return { success: false, error: '缺少 prompt 参数' }
  }

  if (!API_KEY) {
    return { success: false, error: 'API Key 未配置' }
  }

  try {
    const result = await callAI(prompt)
    return { success: true, content: result }
  } catch (err) {
    console.error('AI调用失败:', err)
    return { success: false, error: err.message || 'AI调用失败' }
  }
}

/**
 * 调用智谱GLM接口
 */
async function callAI(prompt) {
  const axios = require('axios')

  const response = await axios.post(API_URL, {
    model: MODEL,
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
  }, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + API_KEY
    },
    timeout: 15000
  })

  if (response.data && response.data.choices && response.data.choices.length > 0) {
    return response.data.choices[0].message.content.trim()
  }

  throw new Error('AI接口返回数据格式异常')
}
