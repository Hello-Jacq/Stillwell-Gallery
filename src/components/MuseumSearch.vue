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
        this.results = body.data.map(cleanRecord).filter(Boolean)
        this.message = this.results.length
          ? 'Showing ' + this.results.length + ' museum results for “' + query + '”.'
          : 'No eligible images found. Try another artist or keyword.'
      } catch {
        this.message = 'The museum could not be reached. Try again or browse our collection.'
      } finally {
        clearTimeout(timer)
        this.loading = false
      }
    },
  },
}
</script>
<template>
  <section class="wrap py-10 text-center">
    <h1 class="heading">Museum search</h1>
    <p class="my-4">
      Discover CC0 works at the Cleveland Museum of Art. Only the 20 prints in
      <a href="#gallery" class="credit">our collection</a> are offered by Stillwell.
    </p>
    <form class="mx-auto flex max-w-xl flex-wrap gap-3" @submit.prevent="search">
      <label class="sr-only" for="museum">Artist or keyword</label>
      <input
        id="museum"
        type="search"
        maxlength="100"
        placeholder="Try Monet or sailboats"
        class="min-w-0 grow"
        v-model="term"
      />
      <button class="btn" :disabled="loading">Search</button>
    </form>
    <p role="status" class="py-5">{{ loading ? 'Searching the museum…' : message }}</p>
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <a
        v-for="work in results"
        :key="work.number"
        :href="work.source"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          :src="work.image"
          alt=""
          class="mb-3 h-56 w-full object-contain"
          loading="lazy"
          @error="$event.target.hidden = true"
        />
        <h2 class="font-display text-xl underline">{{ work.title }}</h2>
        <p>{{ work.artist }}</p>
        <small>CC0 · Cleveland Museum of Art ↗<span class="sr-only"> opens in a new tab</span></small>
      </a>
    </div>
  </section>
</template>
