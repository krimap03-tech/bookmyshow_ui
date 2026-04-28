// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

    modules: ['@nuxtjs/tailwindcss'],

  // css: ['~/assets/css/tailwind.css'],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  // Use a local proxy during development to avoid CORS issues.
  // In development we set public.apiBase to '/api' and configure Vite dev server
  // to proxy '/api' to the backend. In production set the full backend URL.
  runtimeConfig: {
    public: {
      apiBase:
        (globalThis as any).process?.env?.NODE_ENV === 'development'
          ? '/api'
          : 'http://127.0.0.1:8000/api',
    },
  },

  // Vite dev server proxy to forward /api requests to the backend so the
  // browser sees same-origin requests and CORS is avoided during local dev.
  vite: {
    server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
          secure: false,
        },
      },
    },
  },
})

