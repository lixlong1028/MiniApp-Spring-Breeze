# MiniApp Spring Breeze - 春风知我意

一个基于微信小程序的 AI 内容生成应用，为用户提供有趣、温暖的文字内容。

## 🌟 功能特性

- **智能内容生成**：集成智谱 GLM AI 模型，每次生成不同的趣味内容
- **多级分类选择**：用户可选择感兴趣的分类，AI 生成对应内容
- **简洁美观界面**：清新简约的设计风格，流畅的用户体验
- **云端部署**：使用微信云开发，无需独立服务器
- **实时更新**：内容实时生成，每次都有新惊喜

## 📱 小程序体验

1. 使用微信扫描下方体验版二维码
2. 或搜索小程序名称「春风知我意」（审核通过后）

## 🛠️ 技术栈

### 前端
- 微信小程序原生框架
- WXML + WXSS + JavaScript

### 后端
- 微信云开发（CloudBase）
- 云函数（Node.js）
- 智谱 GLM-4-Flash API

### AI 集成
- 智谱 GLM-4-Flash 大语言模型
- 实时 AI 内容生成

## 📁 项目结构

```
MiniApp-Spring-Breeze/
├── miniprogram/           # 小程序前端代码
│   ├── pages/            # 页面文件
│   │   ├── index/        # 首页（选择一级选项）
│   │   ├── category/     # 分类页（选择二级选项）
│   │   └── content/      # 内容展示页
│   ├── utils/            # 工具函数
│   └── app.js            # 小程序入口
├── cloudfunctions/        # 云函数
│   └── generateContent/  # AI 内容生成云函数
├── spec/                 # 项目规范文档
│   ├── Me2AI/           # 产品需求文档
│   └── AI2AI/           # 技术架构文档
└── project.config.json   # 小程序项目配置
```

## 🚀 快速开始

### 前置条件
- 微信开发者工具
- 微信小程序 AppID
- 智谱 GLM API Key（用于内容生成）

### 本地开发
1. 克隆项目：
   ```bash
   git clone https://github.com/lixlong1028/MiniApp-Spring-Breeze.git
   ```

2. 导入到微信开发者工具：
   - 打开微信开发者工具
   - 选择「导入项目」
   - 选择项目目录

3. 配置云函数环境变量：
   - 在云开发控制台为 `generateContent` 云函数添加环境变量 `AI_API_KEY`
   - 值为你的智谱 GLM API Key

4. 部署云函数：
   - 在微信开发者工具中，右键 `cloudfunctions/generateContent`
   - 选择「创建并部署：所有文件」

### 环境变量配置
云函数需要以下环境变量：
- `AI_API_KEY`: 智谱 GLM API Key

## 🔧 云函数配置

### `generateContent` 云函数
- **功能**：调用智谱 GLM API 生成内容
- **技术栈**：Node.js + wx-server-sdk + axios
- **部署方式**：微信云开发

## 📄 项目规范

本项目采用 **spec 驱动 AICoding 的双层编码模式**：

### Me2AI（产品层）
- `需求描述.md`: 产品功能、用户路径、交互细节
- `技术约束.md`: 技术栈、架构、外部依赖要求
- `任务规划.md`: 迭代顺序、开发优先级、任务拆解

### AI2AI（技术层）
- `前端架构信息.md`: 当前前端的目录结构、模块职责
- `后端架构信息.md`: 当前后端的接口列表、服务依赖
- `协议和数据.md`: 前后端交互的接口定义、数据结构

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 更新日志

### v1.0.0 (2025-05-05)
- 初始版本发布
- 实现核心 AI 内容生成功能
- 完成三级页面交互流程
- 集成微信云开发

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 👥 联系方式

- 项目主页：[https://github.com/lixlong1028/MiniApp-Spring-Breeze](https://github.com/lixlong1028/MiniApp-Spring-Breeze)
- 问题反馈：[GitHub Issues](https://github.com/lixlong1028/MiniApp-Spring-Breeze/issues)

---

**春风知我意，吹梦到西洲** - 让 AI 为你带来温暖与惊喜