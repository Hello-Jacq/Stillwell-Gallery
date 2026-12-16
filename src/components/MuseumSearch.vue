<script>
// Only bind plain text and trusted museum URLs from the external response.
function cleanRecord(row) {
  if (row?.share_license_status !== 'CC0' || typeof row.title !== 'string') return null
  const number = row.accession_number
  if (typeof number !== 'string' || !/^[a-z0-9._-]+$/i.test(number)) return null
  const image = row.images?.web?.url
  if (typeof image !== 'string' || !image.startsWith('https://openaccess-cdn.clevelandart.org/'))
    return null
  const artist = row.creators?.[0]?.description
  return {
    number,
    image,
    title: row.title,
    artist: typeof artist === 'string' ? artist : 'Artist unrecorded',
    source: 'https://www.clevelandart.org/art/' + number,
  }
}
export default {
  emits: ['select'],
  data() {
    return { term: '', results: [], loading: false, message: '', controller: null }
  },
  beforeUnmount() {
    this.controller?.abort()
  },
  methods: {
    async search() {
      const query = this.term.trim()
      if (this.loading) return
      this.results = []
      if (!query) {
        this.message = 'Enter an artist or keyword.'
        return
      }
      this.loading = true
      this.message = ''
      this.controller = new AbortController()
      const timer = setTimeout(() => this.controller.abort(), 22000)
      try {
        const params = new URLSearchParams({
          q: query.toLowerCase(),
          cc0: '1',
          has_image: '1',
          limit: '12',
        })
        const response = await fetch('/museum-search?' + params, {
          signal: this.controller.signal,
        })
        if (!response.ok) throw new Error('Museum unavailable')
        const body = await response.json()
        if (!Array.isArray(body?.data)) throw new Error('Unexpected response')
        this.results = body.data.map(cleanRecord).filter(Boolean).slice(0, 12)
        this.message = this.results.length
          ? 'Showing ' + this.results.length + ' results for “' + query + '”.'
          : 'No eligible images found. Try another artist or keyword.'
      } catch {
        this.message = 'Live search is unavailable. Try again or browse The Collection.'
      } finally {
        clearTimeout(timer)
        this.loading = false
      }
    },
  },
}
</script>

<template>
  <section class="wrap py-9 text-center">
    <h1 class="heading">Discover more artwork</h1>
    <p class="my-4">Search by artist or subject. These works are for viewing only.</p>
    <a class="credit" href="#gallery">Back to The Collection</a>
    <form class="mx-auto mt-6 flex max-w-xl flex-wrap gap-3" @submit.prevent="search">
      <label class="sr-only" for="query">Artist or keyword</label>
      <input
        id="query"
        type="search"
        maxlength="100"
        placeholder="Try Monet or sailboats"
        class="min-w-0 grow"
        v-model="term"
      />
      <button class="btn px-6" :disabled="loading">Search</button>
    </form>
    <p role="status" class="py-5">{{ loading ? 'Searching…' : message }}</p>
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <button v-for="work in results" :key="work.number" @click="$emit('select', work)">
        <img
          :src="work.image"
          alt=""
          class="mb-3 h-56 w-full object-contain"
          loading="lazy"
          @error="$event.target.hidden = true"
        />
        <span class="block font-display text-xl">{{ work.title }}</span>{{ work.artist }}
      </button>
    </div>
  </section>
</template>
