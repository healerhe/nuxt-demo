<template>
  <div class="header">
    <div class="headerBox">
      <img src="../../../public/favicon.ico" alt="" />
      <a-select v-model="locale" placeholder="Select" @change="changeLang">
        <a-select-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </a-select>
      <!-- <NuxtLink
        v-for="locale in availableLocales"
        :key="locale"
        :to="switchLocalePath(locale)"
        >{{ locale }}</NuxtLink
      > -->
    </div>
    <hr />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { locale, locales } = useI18n();

const options = [
  {
    value: "en",
    label: "English",
  },
  {
    value: "zh",
    label: "中文",
  },
];

const switchLocalePath = useSwitchLocalePath();

const availableLocales = computed(() => {
  return (locales.value).filter(i => i.code !== locale.value)
})

// 语言切换跳转页面
const localeRoute = useLocaleRoute()
const changeLang = async () => {
    // 用于把当前页面生成对应的语言前缀的路由,例如:/zh/,/zh/about
    const routePath = localeRoute({ path: route.fullPath, query: { ...route.query } })
    if (routePath) {
        return navigateTo(routePath.fullPath)  // 路由跳转
    }
}
</script>

<style scoped lang="scss">
.header {
  .headerBox {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
}
</style>
