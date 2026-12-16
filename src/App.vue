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
    return {
      page: 'home',
      roomId: '',
      side: 0,
      selected: null,
      size: 0,
      sheets: ['8 × 10', '11 × 14', '16 × 20'],
      prices: [35, 49, 69],
    }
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
      this.page =
        page === 'museum' || (page === 'gallery' && id === 'discover')
          ? 'discover'
          : page === 'gallery'
            ? 'gallery'
            : 'home'
      this.roomId = rooms.some((room) => room.id === id) ? id : ''
      this.side = side === '1' ? 1 : 0
      document.title =
        { home: 'Home', gallery: 'Gallery', discover: 'Discover more artwork' }[this.page] +
        ' | Stillwell Gallery'
      if (this.$refs.detail?.open) this.$refs.detail.close()
      if (previous !== this.page || !id)
        this.$nextTick(() => {
          this.$refs.main.focus({ preventScroll: true })
          window.scrollTo(0, 0)
        })
    },
    show(art) {
      this.selected = art
      this.size = 0
      this.$nextTick(() => this.$refs.detail.showModal())
    },
  },
}
</script>
<template>
  <a class="skip" href="#main" @click.prevent="$refs.main.focus()">Skip to content</a>
  <SiteHeader :page="page === 'discover' ? 'gallery' : page" />
  <main id="main" ref="main" tabindex="-1" class="min-h-[70vh]">
    <HomePage v-if="page === 'home'" :room-id="roomId || 'drawing'" :side="side" @select="show" />
    <GalleryPage v-else-if="page === 'gallery'" :filter="roomId" @select="show" />
    <MuseumSearch v-else @select="show" />
  </main>
  <SiteFooter />
  <dialog ref="detail" aria-labelledby="detail-title" class="product">
    <button autofocus class="close" @click="$refs.detail.close()">Close ×</button>
    <div v-if="selected" :key="selected.number" class="product-body">
      <div class="mount">
        <img :src="selected.image" :alt="selected.description || selected.title" />
      </div>
      <div class="information">
        <h2 id="detail-title" class="heading">{{ selected.title }}</h2>
        <p class="mt-2">{{ selected.artist }}</p>
        <template v-if="selected.room">
          <p class="description my-5">{{ selected.description }}</p>
          <p class="font-display text-2xl" aria-live="polite">${{ prices[size] }} USD</p>
          <fieldset class="my-6">
            <legend class="mb-2 font-semibold">Print size in inches</legend>
            <div class="grid grid-cols-3 gap-2">
              <label v-for="(sheet, index) in sheets" :key="sheet" class="sheet">
                <input class="sr-only" type="radio" name="sheet" v-model="size" :value="index" />{{
                  sheet
                }}
              </label>
            </div>
          </fieldset>
          <a
            class="btn"
            @click="$refs.detail.close()"
            :href="'#home/' + selected.room + '/' + selected.view"
            >Wall preview</a
          >
        </template>
        <p v-else class="my-6">Available for viewing only.</p>
        <button class="back" @click="$refs.detail.close()">
          {{
            page === 'home'
              ? 'Back to room'
              : page === 'discover'
                ? 'Back to results'
                : 'Back to Gallery'
          }}
        </button>
        <details>
          <summary>Artwork details</summary>
          <p>Cleveland Museum of Art</p>
          <p>Accession {{ selected.number }}</p>
          <p>CC0 Public Domain</p>
        </details>
      </div>
    </div>
  </dialog>
</template>
