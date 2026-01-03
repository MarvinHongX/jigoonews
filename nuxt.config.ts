// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: '지구뉴스',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: '전 세계 이슈를 쉽고 빠르게 전달하는 종합 뉴스 플랫폼입니다.' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: "google-site-verification", content: "prJhyIf1wcrOEq1RRuK4-oRPSKxy_ya5Eh0B6ACqmDY" },
        { name: "google-adsense-account", content: "ca-pub-9944647203025348" },
        { name: "naver-site-verification", content: "d9b7eb3d5a4c3791e42ce09faee7a4720e84422c" },

        // ✅ Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: '지구뉴스' },
        { property: 'og:description', content: '전 세계 이슈를 쉽고 빠르게 전달하는 종합 뉴스 플랫폼입니다.' },
        { property: 'og:image', content: 'https://jigoonews.com/layout/images/logo.webp' },
        { property: 'og:url', content: 'https://jigoonews.com' }
      ],
      link: [
        {
            id: 'theme-css',
            rel: 'stylesheet',
            type: 'text/css',
            href: '/themes/theme.css'
        }
      ]
    }
},
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxtjs/sitemap', '@nuxt/ui', '@nuxtjs/robots'],
  css: ['@/assets/styles.scss'],
  robots: {
   allow: '/',
   sitemap: 'https://jigooenw.com/sitemap.xml'
  },
  
})