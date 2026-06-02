# sunanaya个人随笔博客｜VitePress搭建手册
## 环境前置（首次搭建必备）
1. 电脑安装 Node.js（LTS长期版），终端输入 node -v 验证安装成功
2. 新建空文件夹 my-blog 作为博客项目根目录

## 一、从零搭建完整步骤
### 1. 初始化项目 & 安装依赖
打开终端，进入 my-blog 文件夹依次执行：
```bash
# 初始化npm配置
npm init -y
# 切换国内镜像（加速下载）
npm config set registry https://registry.npmmirror.com
# 安装VitePress框架
npm add -D vitepress
```

### 2. 项目目录规则（重点：不创建docs文件夹，所有md文件与.vitepress同级）
最终目录结构：
```
my-blog/
├─ .vitepress/
│   └─ config.js       // 导航、侧边栏配置文件
├─ index.md            // 博客首页
├─ about.md            // 关于我页面
├─ markdown-examples.md
└─ api-examples.md
```

### 3. 配置文件填写
1. 在根目录手动新建 .vitepress 文件夹，内部新建 config.js，填入如下代码：
```js
export default {
  title: 'sunanaya随笔',
  description: '个人学习随笔博客',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '学习笔记', link: '/markdown-examples' },
      { text: '接口示例', link: '/api-examples' },
      { text: '关于我', link: '/about' }
    ],
    sidebar: [
      {
        text: '文档示例',
        collapsed: false,
        items: [
          { text: 'Markdown示例', link: '/markdown-examples' },
          { text: 'API示例', link: '/api-examples' }
        ]
      },
      {
        text: '个人信息',
        collapsed: false,
        items: [
          { text: '关于我', link: '/about' }
        ]
      }
    ]
  }
}
```
2. 根目录新建4个md文档：
- index.md：首页配置
- about.md：# 关于我
- markdown-examples.md
- api-examples.md

## 二、日常启动本地博客（永远用这个命令，不报错）
```bash
npm run docs:dev
```
访问：http://localhost:5173

## 三、打包博客（生成网页文件，用于部署）
```bash
npm run docs:build
```
打包后文件在：.vitepress/dist

## 四、新增文章
1. 根目录新建 xxx.md
2. 在 config.js 的 nav / sidebar 里添加链接
3. 保存自动刷新
```

---

你现在直接试：
```bash
npm run docs:dev
```
**一定能正常启动！**
打包就用：
```bash
npm run docs:build
```