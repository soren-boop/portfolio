# 📱 个人作品集网站

这是一个个人简历和作品集网站，用 **HTML、CSS、JavaScript** 从零开始创建。

## ✨ 功能特性

- 🎨 **现代设计**：使用渐变色和卡片式布局
- 📱 **响应式设计**：完美适配手机、平板、电脑等各种设备
- ⚡ **交互动画**：平滑的过渡效果和动画
- 🔗 **导航功能**：点击导航链接平滑滚动到各个部分
- 💌 **联系表单**：可以接收访客的消息

## 📂 项目结构

```
portfolio/
├── index.html       # 网页主文件，包含所有HTML结构
├── styles.css       # 样式文件，定义网站的外观
├── script.js        # JavaScript文件，添加交互功能
└── README.md        # 项目说明文档（就是这个文件）
```

## 🚀 快速开始

### 方法1：本地运行

1. **克隆或下载这个仓库**
   ```bash
   git clone https://github.com/soren-boop/portfolio.git
   cd portfolio
   ```

2. **用浏览器打开 `index.html`**
   - 双击 `index.html` 文件，或者
   - 在VS Code中右键选择 "Open with Live Server"

3. **就完成了！** 你现在可以看到网站了。

### 方法2：使用Live Server（推荐）

如果你用VS Code：

1. 安装 "Live Server" 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"
4. 浏览器会自动打开网站

## 📝 文件详解

### `index.html`
网页的骨架，包含：
- **导航栏**：页面顶部的菜单
- **首页部分**：大标题和介绍
- **关于我**：个人简介
- **技能**：你掌握的技能和进度条
- **项目**：你完成的项目展示
- **联系**：邮件表单和社交媒体链接
- **页脚**：网页底部

### `styles.css`
定义网站的美观样式：
- **颜色主题**：靛蓝色和粉色
- **布局**：使用CSS Grid实现响应式设计
- **动画**：鼠标悬停效果、淡入动画等
- **适配**：@media查询确保在手机上也好看

### `script.js`
添加交互功能：
- **平滑滚动**：点击导航链接时平滑滑动
- **表单处理**：处理联系表单提交
- **动画触发**：页面加载时卡片淡入
- **进度条**：滚动到技能部分时进度条填充

## 🎨 自定义你的网站

### 修改个人信息

打开 `index.html`，找到以下部分进行编辑：

```html
<!-- 修改你的名字 -->
<h1>Hello, 我是 Soren Boop</h1>

<!-- 修改简介 -->
<p class="description">我正在学习Web开发，致力于创建美观且高效的网站应用</p>

<!-- 修改你的GitHub链接 -->
<a href="https://github.com/你的用户名" class="contact-link" target="_blank">
    <span>GitHub</span>
</a>

<!-- 修改你的邮箱 -->
<a href="mailto:你的邮箱@example.com" class="contact-link">
    <span>邮件</span>
</a>
```

### 修改颜色主题

打开 `styles.css`，找到这个部分：

```css
:root {
    --primary-color: #6366f1;      /* 改成你喜欢的颜色代码 */
    --secondary-color: #ec4899;    /* 改成你喜欢的颜色代码 */
}
```

**常用颜色代码：**
- 红色：`#ef4444`
- 蓝色：`#3b82f6`
- 绿色：`#10b981`
- 紫色：`#a855f7`
- 黄色：`#eab308`

### 添加你的项目

找到这个部分，复制一个 `project-card` 进行编辑：

```html
<div class="project-card">
    <h3>你的项目名称</h3>
    <p>项目描述</p>
    <div class="project-tags">
        <span class="tag">技术1</span>
        <span class="tag">技术2</span>
    </div>
    <a href="项目链接" class="project-link">查看项目 →</a>
</div>
```

## 🌐 部署到互联网

让全世界都能看到你的网站！

### 方法1：GitHub Pages（最简单，推荐）

1. 确保你的仓库是 **public**（公开）
2. 进入仓库设置 → Pages
3. 在 "Source" 选择 "main" 分支
4. 点击 Save
5. 等待几分钟，你的网站会出现在：`https://soren-boop.github.io/portfolio`

### 方法2：Vercel（更强大）

1. 打开 https://vercel.com
2. 点击 "Import Project"
3. 选择你的 GitHub 仓库
4. 点击 Deploy
5. 等待完成，你会得到一个链接

### 方法3：Netlify

1. 打开 https://netlify.com
2. 拖拽 `portfolio` 文件夹到页面
3. 等待上传完成
4. 你会得到一个临时链接

## 📚 学习资源

### 初学者友好的教程
- **HTML基础**：https://developer.mozilla.org/zh-CN/docs/Web/HTML
- **CSS基础**：https://developer.mozilla.org/zh-CN/docs/Web/CSS
- **JavaScript基础**：https://developer.mozilla.org/zh-CN/docs/Web/JavaScript

### 配色工���
- https://coolors.co/ - 生成配色方案
- https://color-hex.com/ - 查找颜色代码

### 图标和图片
- https://iconmonstr.com/ - 免费图标
- https://unsplash.com/ - 免费高质量图片
- https://pexels.com/ - 免费图片库

## 💡 下一步学习建议

1. **添加更多功能**
   - 图片轮播
   - 模态对话框
   - 深色模式

2. **学习前端框架**
   - React
   - Vue
   - Svelte

3. **学习后端**
   - Node.js
   - Python Django
   - Java Spring

4. **数据库**
   - MongoDB
   - PostgreSQL
   - MySQL

## 🤝 贡献

如果你有改进建议，欢迎提交 Issues 或 Pull Requests！

## 📄 许可证

MIT License - 自由使用和修改

---

**最后更新时间**：2026年8月19日

**作者**：Soren Boop

**GitHub**：https://github.com/soren-boop/portfolio

**祝你开发愉快！** 🚀✨