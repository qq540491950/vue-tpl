# vue-tpl

基于 Vue 3 + TypeScript + Vite 的前端项目模板，集成了常用工具链与示例页面。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 + TypeScript |
| 构建工具 | Vite |
| UI 组件库 | Element Plus（手动按需导入） |
| CSS 引擎 | UnoCSS（presetUno + presetAttributify） |
| 状态管理 | Pinia |
| 路由 | Vue Router |
| HTTP 请求 | Axios |
| 地图 | Cesium |
| CSS 预处理 | Sass |
| 单元测试 | Vitest |
| E2E 测试 | Playwright |
| 代码规范 | ESLint + OXLint + Prettier |

## 项目结构

```
src/
├── assets/
│   └── base.css          # 全局基础样式（html/body/#app 全屏无滚动）
├── components/           # 公共组件
├── router/
│   └── index.ts          # 路由配置
├── stores/
│   └── counter.ts        # Pinia 示例 store
├── views/
│   ├── HomeView.vue      # Element Plus 组件示例页
│   ├── MapView.vue       # Cesium 地图示例页
│   └── AboutView.vue     # 关于页
├── App.vue
└── main.ts
```

## 开发约定

- Element Plus 组件**手动按需导入**，CSS 在 `main.ts` 一次性全量引入
- 样式统一使用 **UnoCSS 类名**，不使用内联 `style`
- 不使用自动导入插件，保持代码可读性

## 快速开始

```sh
npm install
```

### 开发模式

```sh
npm run dev
```

### 构建生产版本

```sh
npm run build
```

### 单元测试

```sh
npm run test:unit
```

### E2E 测试

```sh
# 首次运行需安装浏览器
npx playwright install

npm run test:e2e
```

### 代码检查

```sh
npm run lint
```

## IDE 推荐

[VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
