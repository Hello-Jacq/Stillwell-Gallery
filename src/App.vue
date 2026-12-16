<script>
import SiteHeader from './components/SiteHeader.vue'
import HomePage from './components/HomePage.vue'
import SiteFooter from './components/SiteFooter.vue'
import GalleryPage from './components/GalleryPage.vue'
import MuseumSearch from './components/MuseumSearch.vue'
import { rooms } from './data/catalogue'

export default {
  components: { SiteHeader, HomePage, SiteFooter, GalleryPage, MuseumSearch },
  data() {
    return { page: 'home', roomId: '', side: 0, selected: null, size: '8 × 10' }
  },
  created() {
    this.navigate()
  },
  mounted() {
    window.addEventListener('hashchange', this.navigate)
  },
  beforeUnmount() {
    window.removeEventListener('hashchange', this.navigate)
  },
  methods: {
    navigate() {
      const [page, id, side] = location.hash.slice(1).split('/')
      if (page === 'main' || page === 'contact') return
      const previous = this.page
      this.page = ['gallery', 'museum'].includes(page) ? page : 'home'
      this.roomId = rooms.some((room) => room.id === id) ? id : ''
      this.side = side === '1' ? 1 : 0
      document.title =
        { home: 'Home', gallery: 'Gallery', museum: 'Museum search' }[this.page] + ' | Stillwell Gallery'
      if (this.$refs.detail?.open) this.$refs.detail.close()
      if (previous !== this.page || !id)
        this.$nextTick(() => {
          this.$refs.main.focus({ preventScroll: true })
          window.scrollTo(0, 0)
        })
    },
    show(art) {
      this.selected = art
      this.size = '8 × 10'
      this.$nextTick(() => this.$refs.detail.showModal())
    },
  },
}
</script>
<template>
  <a class="skip" href="#main" @click.prevent="$refs.main.focus()">Skip to content</a>
  <SiteHeader />
  <main id="main" ref="main" tabindex="-1" class="min-h-[70vh]">
    <HomePage v-if="page === 'home'" :room-id="roomId || 'drawing'" :side="side" @select="show" />
    <GalleryPage v-else-if="page === 'gallery'" :filter="roomId" @select="show" />
    <MuseumSearch v-else />
  </main>
  <SiteFooter />
  <dialog
    ref="detail"
    aria-labelledby="detail-title"
    class="m-auto w-[min(94vw,620px)] p-6 text-center bg-paper text-oxblood"
  >
    <button class="block ml-auto p-2 underline" @click="$refs.detail.close()">Close ×</button>
    <template v-if="selected">
      <img class="w-full h-[34vh] object-contain" :src="selected.image" :alt="selected.description" />
      <h2 class="font-display text-2xl mt-4" id="detail-title">{{ selected.title }}</h2>
      <p>{{ selected.artist }}</p>
      <a class="credit" :href="selected.source" target="_blank" rel="noopener noreferrer"
        >Cleveland Museum of Art · CC0 ↗</a
      >
      <p class="my-3">{{ selected.description }}</p>
      <label
        >Print size
        <select v-model="size">
          <option>8 × 10</option>
          <option>11 × 14</option>
          <option>16 × 20</option>
        </select>
        in.
      </label>
      <p class="my-3" aria-live="polite">From ${{ selected.price }} USD · {{ size }} inch sheet</p>
      <a class="btn" @click="$refs.detail.close()" :href="'#home/' + selected.room + '/' + selected.view"
        >Wall preview</a
      >
    </template>
  </dialog>
</template>
