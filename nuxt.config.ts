import { resolve } from "node:path";

// https://nuxt.com/docs/api/configuration/nuxt-config
const IS_DEV = process.env.NODE_ENV === "development";

const baseURL = IS_DEV ? "/" : "/iportal/apps/imagex/";
export default defineNuxtConfig({
  srcDir: "src/",
  serverDir: 'server',
  devtools: { enabled: true },
  ssr: false,
  nitro: {
    publicAssets: [
      {
        baseURL: "locales",
        dir: resolve(__dirname, "src/assets/locales"),
      },
    ],
  },
  app: {
    baseURL,
    head: {
      title: "AIAgent",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { hid: "description", name: "description", content: "" },
        { name: "format-detection", content: "telephone=no" },
      ],
    },
  },
  css: [],
  components: {
    dirs: [
      {
        path: "~/components/elements/",
        prefix: "sm-aiagent",
      },
    ],
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "@/assets/styles/default.scss";',
        },
      },
    },
  },
  modules: [
    // ...
    [
      "@pinia/nuxt",
      {
        autoImports: [
          // 自动引入 `defineStore()`
          "defineStore",
          // 自动引入 `defineStore()` 并重命名为 `definePiniaStore()`
          ["defineStore", "definePiniaStore"],
        ],
      },
    ],
    [
      "@nuxtjs/i18n",
      {
        langDir: './assets/locales/',
        // 设置翻译策略, 不同策略对应不同行为，如果我们希望在路由上添加翻译类型作为前缀，例如：/zh/home，可以使用 prefix_except_default
        strategy: 'no_prefix',
        // 默认语言
        defaultLocale: 'en-US',
        // 支持的翻译语言
        locales: [
            {
              code: "en-US",
              iso: 'en-US', // 用于 SEO 优化
              name: "English(US)",
              file: "en.json", // locales/ 目录下的翻译文件路径，当开启 lazy 时，这个是必填的
            },
            {
              code: "zh-CN",
              iso: 'zh-Hans',
              name: "简体中文",
              file: "zh.json",
            }
        ],
        vueI18n: "./i18n.config.ts", // 通过vueI18n配置
        detectBrowserLanguage: {
          useCookie: true,
          cookieKey: 'language'
        }
      },
      
    ],
    '@ant-design-vue/nuxt'
  ]
});
