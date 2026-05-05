/**
 * 选项配置数据
 * 一级选项 -> 二级选项 -> AI生成提示词
 */

const optionsData = {
  categories: [
    {
      id: 'hungry',
      name: '肚子饿了',
      emoji: '🍜',
      color: '#FF9A76',
      subCategories: [
        {
          id: 'random_recipe',
          name: '随机菜谱',
          emoji: '🍳',
          prompt: '请生成一道家常菜的详细菜谱，包括菜名、所需食材和简单做法步骤，控制在100字以内。每次生成不同的菜谱，要求简单易做。'
        },
        {
          id: 'weird_food',
          name: '搞怪美食',
          emoji: '🤪',
          prompt: '请生成一个搞怪猎奇的美食搭配组合，要有创意但理论上有一定可行性，控制在60字以内。每次生成不同的搭配。'
        },
        {
          id: 'food_trivia',
          name: '美食冷知识',
          emoji: '🧊',
          prompt: '请生成一个关于食物或饮食的有趣冷知识，要有趣且大部分人都不知道，控制在80字以内。每次生成不同的冷知识。'
        }
      ]
    },
    {
      id: 'play_game',
      name: '想打游戏',
      emoji: '🎮',
      color: '#7EC8E3',
      subCategories: [
        {
          id: 'game_recommend',
          name: '游戏推荐',
          emoji: '🎯',
          prompt: '请推荐一款小众但好玩的手机游戏，简要说明类型和亮点，控制在80字以内。每次推荐不同的游戏。'
        },
        {
          id: 'game_trivia',
          name: '游戏冷知识',
          emoji: '🕹️',
          prompt: '请生成一个关于电子游戏的有趣冷知识或小故事，控制在80字以内。每次生成不同的内容。'
        },
        {
          id: 'mini_game_idea',
          name: '小游戏点子',
          emoji: '💡',
          prompt: '请生成一个简单有趣的现实小游戏玩法说明，不需要任何道具或只需要身边常见物品，控制在80字以内。每次生成不同的游戏。'
        }
      ]
    },
    {
      id: 'go_out',
      name: '出去逛街',
      emoji: '🛍️',
      color: '#FFB7B2',
      subCategories: [
        {
          id: 'city_explore',
          name: '城市探索',
          emoji: '🏙️',
          prompt: '请给出一个城市里小众有趣的探索地点建议，比如特色街区、隐藏小店等，控制在80字以内。每次生成不同的地点。'
        },
        {
          id: 'outdoor_activity',
          name: '户外活动',
          emoji: '🏕️',
          prompt: '请生成一个简单有趣的户外活动建议，适合周末进行，控制在80字以内。每次生成不同的活动。'
        },
        {
          id: 'photo_spot',
          name: '拍照打卡',
          emoji: '📸',
          prompt: '请生成一个拍照打卡的创意姿势或构图建议，有趣且有创意，控制在60字以内。每次生成不同的建议。'
        }
      ]
    },
    {
      id: 'stay_home',
      name: '不想出门',
      emoji: '🏠',
      color: '#B5EAD7',
      subCategories: [
        {
          id: 'riddle',
          name: '猜谜语',
          emoji: '❓',
          prompt: '请生成一个有趣的谜语，先给出谜面，答案用"答案："标注，整体控制在60字以内。每次生成不同的谜语。'
        },
        {
          id: 'love_words',
          name: '土味情话',
          emoji: '💕',
          prompt: '请生成一句原创的土味情话，要有趣不油腻，控制在30字以内。每次生成不同的情话。'
        },
        {
          id: 'short_story',
          name: '小故事',
          emoji: '📖',
          prompt: '请生成一个简短有趣的小故事，有反转或出人意料的结局，控制在100字以内。每次生成不同的故事。'
        },
        {
          id: 'healing_quote',
          name: '治愈短句',
          emoji: '🌸',
          prompt: '请生成一句温暖治愈的短句文案，让人感到放松和被理解，控制在30字以内。每次生成不同的文案。'
        }
      ]
    },
    {
      id: 'find_fun',
      name: '想找点乐子',
      emoji: '🎉',
      color: '#E2C6FF',
      subCategories: [
        {
          id: 'cold_joke',
          name: '冷笑话',
          emoji: '🥶',
          prompt: '请生成一个简短好笑的冷笑话，要有反转，控制在60字以内。每次生成不同的笑话。'
        },
        {
          id: 'brain_teaser',
          name: '脑筋急转弯',
          emoji: '🧠',
          prompt: '请生成一个脑筋急转弯，先给出题目，答案用"答案："标注，控制在50字以内。每次生成不同的题目。'
        },
        {
          id: 'funny_quote',
          name: '搞怪文案',
          emoji: '✍️',
          prompt: '请生成一句搞怪有趣的文案，适合发朋友圈，有创意有梗，控制在30字以内。每次生成不同的文案。'
        },
        {
          id: 'fun_quiz',
          name: '趣味问答',
          emoji: '🎲',
          prompt: '请生成一个趣味知识问答，先给题目，答案用"答案："标注，控制在60字以内。每次生成不同的问答。'
        }
      ]
    }
  ]
}

module.exports = optionsData
