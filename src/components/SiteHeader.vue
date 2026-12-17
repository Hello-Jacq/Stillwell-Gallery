<script>
export default {
  props: { page: String, count: Number },
  emits: ['cart'],
  data() {
    return {
      menuOpen: false,
      links: [
        { label: 'Home', href: '#home' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Discover', href: '#gallery/discover' },
        { label: 'In Your Space', href: '#space' },
      ],
    }
  },
  methods: {
    openCart() {
      this.closeMenu()
      this.$emit('cart')
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen
    },
    closeMenu() {
      this.menuOpen = false
    },
    // Let Tab continue naturally when focus leaves the header.
    onHeaderFocusOut(event) {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        this.closeMenu()
      }
    },
    escapeMenu() {
      if (this.menuOpen) {
        this.closeMenu()
        this.$refs.toggle.focus()
      }
    },
  },
}
</script>

<template>
  <header
    id="home"
    tabindex="-1"
    class="border-b border-bronze"
    @keydown.esc="escapeMenu"
    @focusout="onHeaderFocusOut"
  >
    <div class="wrap flex flex-wrap items-center gap-3 py-5">
      <a class="brand mr-auto" href="#home" @focus="closeMenu" @click="closeMenu"
        >Stillwell Gallery</a
      >
      <button
        ref="toggle"
        type="button"
        class="grid size-11 place-items-center md:hidden"
        aria-controls="navigation"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="toggleMenu"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          class="size-6"
          stroke="currentColor"
          stroke-width="2"
        >
          <path v-if="menuOpen" d="M4 4L20 20M20 4L4 20" />
          <path v-else d="M2 5H22M2 12H22M2 19H22" />
        </svg>
      </button>
      <!-- One list serves both layouts. md:flex keeps it visible on desktop. -->
      <nav
        id="navigation"
        aria-label="Main"
        :class="menuOpen ? 'grid' : 'hidden'"
        class="order-last w-full md:order-none md:flex md:w-auto md:gap-3"
      >
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          :aria-current="link.href === (page === 'discover' ? '#gallery/discover' : '#' + page) ? 'page' : undefined"
          @click="closeMenu"
          class="border-b-2 border-transparent px-3 py-3 text-sm font-semibold hover:border-bronze"
        >
          {{ link.label }}
        </a>
      </nav>

      <button
        type="button"
        class="cart-trigger flex items-center gap-2 min-h-11 font-semibold"
        :aria-label="'Open cart, ' + count + (count === 1 ? ' item' : ' items')"
        aria-haspopup="dialog"
        @click="openCart"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          class="size-6"
          stroke="currentColor"
          fill="none"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 9h6l5 23h22l5-17H13M17 36h20" />
          <circle cx="20" cy="41" r="2.2" />
          <circle cx="35" cy="41" r="2.2" />
          <path d="M18 20h20" stroke="#b58c6a" />
        </svg>
        <span class="hidden md:inline">Cart</span><span class="text-sm">{{ count }}</span>
      </button>
    </div>
  </header>
</template>
