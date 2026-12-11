import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  css: ['~/assets/css/brutalism.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Alif Akbar — Full-Stack & IoT Engineer | Michizaru Studio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Portofolio Muhammad Alif Akbar Fachrul Azizi — Lead Developer di Michizaru Studio. Spesialis Full-Stack Web, SaaS, UI/UX, dan integrasi IoT.'
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Space+Mono:wght@400;700&display=swap'
        }
      ],
    }
  }
})
