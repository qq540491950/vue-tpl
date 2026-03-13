import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config'

// 排除 viteStaticCopy（Cesium 静态资源复制），避免测试时触发耗时的文件复制
const { plugins: vitePlugins, ...restViteConfig } = viteConfig as any
const testPlugins = (vitePlugins as any[]).filter(
  (p: any) => p && p.name !== 'vite-plugin-static-copy',
)

export default mergeConfig(
  { ...restViteConfig, plugins: testPlugins },
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
    },
  }),
)
