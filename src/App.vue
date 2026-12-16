<script>
import './assets/shop.css'
import './assets/space.css'
import SiteHeader from './components/SiteHeader.vue'
import HomePage from './components/HomePage.vue'
import SiteFooter from './components/SiteFooter.vue'
import GalleryPage from './components/GalleryPage.vue'
import MuseumSearch from './components/MuseumSearch.vue'
import ProductPage from './components/ProductPage.vue'
import CartLines from './components/CartLines.vue'
import { rooms, prints } from './data/catalogue'
import { restore, storageKey, unitPrice, keyOf } from './data/shop'

const titles = {
  home: 'Home',
  gallery: 'Gallery',
  space: 'In Your Space',
  discover: 'Discover more artwork',
  cart: 'Your Cart',
  checkout: 'Review your order',
  confirmed: 'Order confirmed',
}
export default {
  components: {
    SiteHeader,
    HomePage,
    SiteFooter,
    GalleryPage,
    MuseumSearch,
    ProductPage,
    CartLines,
  },
  data() {
    return {
      page: 'home',
      roomId: '',
      side: 0,
      selected: null,
      previewArt: null,
      previewOptions: null,
      cart: [],
      receipt: null,
      warning: '',
      added: false,
    }
  },
  computed: {
    lines() {
      return this.cart.map((item) => {
        const unit = unitPrice(item)
        return {
          ...item,
          art: prints.find((p) => p.number === item.number),
          unit,
          subtotal: unit * item.quantity,
          key: keyOf(item),
        }
      })
    },
    total() {
      return this.lines.reduce((sum, line) => sum + line.subtotal, 0)
    },
    count() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0)
    },
  },
  created() {
    try {
      this.cart = restore(localStorage.getItem(storageKey))
    } catch {
      this.warning = 'Saved items could not be restored. Your cart starts empty.'
    }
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
      const [route, id, side] = location.hash.slice(1).split('/')
      if (route === 'contact' || route === 'main') return
      const previous = this.page
      this.$refs.drawer?.close()
      this.$refs.clear?.close()
      this.$refs.detail?.close()
      this.page = Object.hasOwn(titles, route) ? route : 'home'
      if (route === 'museum' || (route === 'gallery' && id === 'discover')) this.page = 'discover'
      if (this.page === 'space') {
        this.previewArt =
          prints.find((item) => item.number === id) ||
          prints.find((item) => item.number === '1960.81')
        if (this.previewOptions?.number !== this.previewArt.number) this.previewOptions = null
      } else {
        this.previewOptions = null
      }
      if (route === 'confirmed' && !this.receipt) this.page = 'cart'
      this.roomId = rooms.some((room) => room.id === id) ? id : ''
      this.side = side === '1' ? 1 : 0
      document.title = titles[this.page] + ' | Stillwell Gallery'
      if (previous !== this.page || !id)
        this.$nextTick(() => {
          this.$refs.main.focus({ preventScroll: true })
          window.scrollTo(0, 0)
        })
    },
    preview(options) {
      this.previewOptions = { ...options }
      location.hash = 'space/' + options.number
    },
    show(art) {
      this.selected = art
      this.$nextTick(() => {
        this.$refs.detail.showModal()
        this.$refs.detail.scrollTop = 0
      })
    },
    save() {
      try {
        if (this.cart.length) localStorage.setItem(storageKey, JSON.stringify(this.cart))
        else localStorage.removeItem(storageKey)
        this.warning = ''
      } catch {
        this.warning = 'Browser storage is unavailable. Changes may not survive a refresh.'
      }
    },
    openCart(added = false) {
      this.added = added
      this.$refs.drawer.showModal()
      this.$refs.drawer.scrollTop = 0
    },
    add(selection) {
      const existing = this.cart.find((item) => keyOf(item) === keyOf(selection))
      if (existing && existing.quantity + selection.quantity > 999) {
        window.alert('Maximum 999 copies per configuration. Please reduce the quantity.')
        return
      }
      if (existing) existing.quantity += selection.quantity
      else this.cart.push({ ...selection })
      this.receipt = null
      this.save()
      this.$refs.detail.close()
      this.openCart(true)
    },
    update(key, quantity) {
      if (quantity === 0) this.cart = this.cart.filter((item) => keyOf(item) !== key)
      else this.cart.find((item) => keyOf(item) === key).quantity = quantity
      this.added = false
      this.save()
    },
    empty() {
      this.cart = []
      this.save()
      this.$refs.clear.close()
    },
    confirmOrder() {
      if (!this.count) return
      // Capture the summary before emptying the reactive cart.
      this.receipt = { count: this.count, total: this.total }
      this.empty()
      location.hash = 'confirmed'
    },
  },
}
</script>
<template>
  <a class="skip" href="#main" @click.prevent="$refs.main.focus()">Skip to content</a>
  <SiteHeader :page="page === 'discover' ? 'gallery' : page" :count="count" @cart="openCart()" />
  <p v-if="warning" class="p-4 text-center" role="alert">{{ warning }}</p>
  <main id="main" ref="main" tabindex="-1" class="min-h-[70vh]">
    <HomePage v-if="page === 'home'" :room-id="roomId || 'drawing'" :side="side" @select="show" />
    <GalleryPage v-else-if="page === 'gallery'" :filter="roomId" @select="show" />
    <MuseumSearch v-else-if="page === 'discover'" @select="show" />
    <section v-else-if="page === 'space'" class="wrap py-6">
      <h1 class="heading text-center">In Your Space</h1>
      <a href="#gallery" class="inline-block py-4 underline">← Back to Gallery</a>
      <ProductPage
        :key="previewArt.number"
        :art="previewArt"
        page="space"
        :initial="previewOptions"
        @add="add"
      />
    </section>
    <section class="wrap py-16 text-center" v-else-if="page === 'confirmed' && receipt">
      <h1 class="heading">Order confirmed</h1>
      <p class="my-5">
        Simulated order · {{ receipt.count }} {{ receipt.count === 1 ? 'print' : 'prints' }} · ${{
          receipt.total
        }}
        USD
      </p>
      <p>Your cart is now empty. No payment was taken.</p>
      <a href="#gallery" class="btn mx-auto max-w-xs mt-6">Return to Gallery</a>
    </section>
    <section v-else class="wrap py-9">
      <a v-if="page === 'checkout'" href="#cart" class="underline">← Back to Cart</a>
      <h1 class="heading text-center mb-8">
        {{ page === 'cart' ? 'Your Cart' : 'Review your order' }}
      </h1>
      <div v-if="count" class="grid md:grid-cols-[1.35fr_1fr] gap-9">
        <div>
          <CartLines :lines="lines" :readonly="page === 'checkout'" @update="update" />
          <div
            v-if="page === 'cart'"
            class="flex flex-wrap justify-between border-t border-bronze py-5 gap-4"
          >
            <a href="#gallery" class="underline">Continue shopping</a>
            <button class="underline" @click="$refs.clear.showModal()">Clear Cart</button>
          </div>
        </div>
        <aside class="summary">
          <h2 class="font-display text-3xl">
            {{ page === 'checkout' ? 'Simulated checkout' : 'Order summary' }}
          </h2>
          <p class="my-4">{{ count }} {{ count === 1 ? 'item' : 'items' }}</p>
          <p v-if="page === 'checkout'" class="mb-4">
            No payment will be taken and no prints will be shipped.
          </p>
          <p class="sum" aria-live="polite">
            {{ page === 'checkout' ? 'Order total' : 'Subtotal' }} <strong>${{ total }} USD</strong>
          </p>
          <a v-if="page === 'cart'" class="btn" href="#checkout">Checkout</a>
          <button v-else class="btn w-full" @click="confirmOrder">Confirm simulated order</button>
          <p class="mt-3 text-sm">
            Shipping and taxes are excluded.
            <span v-if="page === 'checkout'">Confirming clears your cart.</span>
          </p>
        </aside>
      </div>
      <div v-else class="text-center">
        <p>Your cart is empty.</p>
        <a href="#gallery" class="btn mx-auto mt-5 max-w-xs">Return to Gallery</a>
      </div>
    </section>
  </main>
  <SiteFooter />
  <dialog class="product" ref="detail" aria-labelledby="detail-title" @close="selected = null">
    <button autofocus class="close" @click="$refs.detail.close()">Close ×</button>
    <ProductPage
      v-if="selected"
      :art="selected"
      :page="page"
      @add="add"
      @preview="preview"
      @close="$refs.detail.close()"
    />
  </dialog>
  <dialog class="drawer" ref="drawer" aria-labelledby="drawer-title">
    <div class="flex justify-between items-center mb-4">
      <h2 id="drawer-title" class="font-display text-2xl">
        {{ added ? 'Added to cart' : 'Your Cart' }}
      </h2>
      <button autofocus class="min-h-11" @click="$refs.drawer.close()">Close ×</button>
    </div>
    <p v-if="warning" role="alert">{{ warning }}</p>
    <template v-if="count">
      <CartLines :lines="lines" @update="update" />
      <p class="sum" aria-live="polite">
        Subtotal <strong>${{ total }} USD</strong>
      </p>
      <a href="#cart" class="btn mb-3" @click="$refs.drawer.close()">View Cart</a>
      <a href="#checkout" class="btn outline-btn" @click="$refs.drawer.close()">Checkout</a>
    </template>
    <template v-else
      ><p class="mb-4">Your cart is empty.</p>
      <a href="#gallery" class="btn" @click="$refs.drawer.close()">Return to Gallery</a></template
    >
  </dialog>
  <dialog ref="clear" class="clear" aria-labelledby="clear-title">
    <h2 id="clear-title" class="font-display text-2xl mb-4">Remove all items from your cart?</h2>
    <button class="btn outline-btn w-full mb-3" autofocus @click="$refs.clear.close()">
      Keep shopping
    </button>
    <button class="btn w-full" @click="empty">Remove all items</button>
  </dialog>
</template>
