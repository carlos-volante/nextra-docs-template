const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

const originalConfig = withNextra()

module.exports = {
  ...originalConfig,
  async headers() {
    const prev = originalConfig.headers ? await originalConfig.headers() : [];
    return [...prev, {
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "ALLOWALL" },
        { key: "Content-Security-Policy", value: "frame-ancestors *" },
      ],
    }];
  },
};
