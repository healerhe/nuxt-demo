<template>
  <div class="list">
    <h1>列表页</h1>
    <NuxtLink to="/">返回首页</NuxtLink>
    {{ userInfo.nickname }}
    {{ $t('app.title') }}
  </div>
</template>
<script setup lang="ts">
const userInfo = useUserStore().user
</script>

<style lang="scss">
.list {
  background-color: $bgColor;
  color: $theme;
}
</style>