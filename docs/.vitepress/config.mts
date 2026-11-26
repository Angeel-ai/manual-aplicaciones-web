import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Manual Aplicaciones Web',
  description: 'Apuntes técnicos y prácticas de 2º SMR',
  base: '/manual-aplicaciones-web/',
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Bloque 2', link: '/bloque2/2.1.Panorama-CMS-Clasificacion' }
    ],
    sidebar: [
      {
        text: 'Bloque 2',
        items: [
          { text: '2.1. Panorama de los CMS', link: '/bloque2/2.1.Panorama-CMS-Clasificacion' },
          { text: '2.4. Manuales con VitePress', link: '/bloque2/2.4.Generadores-Estaticos-VitePress' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
