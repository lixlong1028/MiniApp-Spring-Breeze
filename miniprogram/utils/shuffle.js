/**
 * Fisher-Yates 洗牌算法
 * 随机打乱数组顺序
 */
function shuffle(arr) {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/**
 * 带权重的随机洗牌
 * 尝试避免短时间内与上次结果完全相同
 * @param {Array} arr 待洗牌数组
 * @param {Array} lastArr 上次洗牌结果（可选）
 * @returns {Array} 洗牌后的数组
 */
function shuffleWithAntiRepeat(arr, lastArr) {
  let result = shuffle(arr)
  // 如果有上一次结果，尝试避免首项相同
  if (lastArr && lastArr.length > 0 && result.length > 1) {
    let attempts = 0
    while (result[0].id === lastArr[0].id && attempts < 5) {
      result = shuffle(arr)
      attempts++
    }
  }
  return result
}

module.exports = {
  shuffle,
  shuffleWithAntiRepeat
}
