<script>
import SiteHeader from './components/SiteHeader.vue'
import HomePage from './components/HomePage.vue'
import SiteFooter from './components/SiteFooter.vue'

export default {
  components: { SiteHeader, HomePage, SiteFooter },
}
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <HomePage />
  </main>
  <SiteFooter />
</template>
