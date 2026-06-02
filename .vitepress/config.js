export default {
  title: 'sunanaya随笔',
  description: '个人学习随笔博客',
  themeConfig: {
    // 顶部导航
    nav: [
      { text: '首页', link: '/' },
      { text: '学习笔记', link: '/markdown-examples' },
      { text: '接口示例', link: '/api-examples' },
      { text: '关于我', link: '/about' }
    ],
    // 左侧侧边栏
    sidebar: [
      {
        text: '文档示例', // 侧边栏大分类标题
        collapsed: false, // 默认展开，true默认折叠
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