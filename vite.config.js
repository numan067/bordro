export default {
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: false,
    watch: {
      ignored: ['**/.git/**', '**/.firebase/**', '**/node_modules/**', '**/dist/**', '**/*.apk']
    }
  }
};
