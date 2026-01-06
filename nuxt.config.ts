// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxtjs/strapi"],
  strapi: {
    url: "http://localhost:1337", // Pastikan ini sesuai port Strapi Anda
  },
  future: {
    compatibilityVersion: 4,
  },
  alias: {
    "~": ".",
    "@": ".",
  },
  app: {
    head: {
      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Mulish:wght@300;400;500;600;700;800&display=swap",
        },
      ],
    },
  },
});
