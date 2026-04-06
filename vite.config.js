import { defineConfig } from 'vite';
import inject from '@rollup/plugin-inject';

export default defineConfig({
  plugins: [
    inject({
      // При встрече $ или jQuery в коде, Vite автоматически 
      // добавит импорт из пакета 'jquery'
      $: 'jquery',
      jQuery: 'jquery',
    }),
  ],
});
