<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
  watch: {
    '$i18n.locale': {
      immediate: true,
      handler(locale) {
        document.documentElement.lang = locale
      }
    }
  }
}
</script>
