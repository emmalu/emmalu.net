import { defineConfig } from 'vitest/config'

export default defineConfig({
  assetsInclude: ['**/*.svg'],
  test: {
    environment: 'happy-dom',
  },
})
