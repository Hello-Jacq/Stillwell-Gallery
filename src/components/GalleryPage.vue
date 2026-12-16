<script>
import { rooms, prints } from '../data/catalogue'
export default {
  props: { filter: String },
  emits: ['select'],
  data() {
    return { rooms, term: '', sort: 'featured' }
  },
  computed: {
    visible() {
      const query = this.term.toLowerCase().trim()
      const matches = prints.filter(
        (art) =>
          (!this.filter || art.room === this.filter) &&
          (art.title + ' ' + art.artist).toLowerCase().includes(query),
      )
      if (this.sort !== 'featured') matches.sort((a, b) => a[this.sort].localeCompare(b[this.sort]))
      return matches
    },
  },
  methods: {
    resetFilters() {
      this.term = ''
      this.changeRoom('')
    },
    changeRoom(id) {
      location.hash = id ? 'gallery/' + id : 'gallery'
    },
  },
}
</script>
<template>
  <section class="wrap py-9 text-center">
    <h1 class="heading">Gallery</h1>
    <p class="my-3 text-sm">
      Fine art prints from the Cleveland Museum of Art ·
      <a class="underline" href="#museum">Museum search</a>
    </p>
    <h2 class="font-display text-2xl my-6">The Collection</h2>
    <div class="flex flex-wrap gap-3 items-center mb-8">
      <input
        class="grow min-w-0 sm:max-w-md"
        type="search"
        aria-label="Search by title or artist"
        placeholder="Search by title or artist"
        v-model="term"
      />
      <span class="sm:ml-auto" role="status"
        >{{ visible.length }} {{ visible.length === 1 ? 'print' : 'prints' }}</span
      >
      <select aria-label="Filter by room" :value="filter" @change="changeRoom($event.target.value)">
        <option value="">All rooms</option>
        <option v-for="room in rooms" :key="room.id" :value="room.id">{{ room.name }}</option>
      </select>
      <select aria-label="Sort prints" v-model="sort">
        <option value="featured">Featured</option>
        <option value="title">Title</option>
        <option value="artist">Artist</option>
      </select>
    </div>
    <p v-if="!visible.length">
      No matching prints.
      <button
        class="underline"
        @click="resetFilters"
      >
        Show all prints
      </button>
    </p>
    <div class="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      <article v-for="art in visible" :key="art.number" class="flex flex-col items-center">
        <button class="w-full" @click="$emit('select', art)">
          <img class="art" :src="art.image" :alt="art.description" loading="lazy" />
          <span class="block font-display text-2xl mt-4">{{ art.title }}</span>
        </button>
        <p>{{ art.artist }}</p>
        <p class="text-sm my-2">{{ art.description }}</p>
        <p class="mt-auto font-semibold">From ${{ art.price }} USD</p>
        <a class="credit py-2" target="_blank" rel="noopener noreferrer" :href="art.source"
          >Cleveland Museum of Art · CC0 ↗<span class="sr-only"> {{ art.title }} in a new tab</span></a
        >
        <div class="grid grid-cols-2 w-full">
          <a class="btn outline-btn" :href="'#home/' + art.room + '/' + art.view">Wall preview</a>
          <button class="btn" @click="$emit('select', art)">Choose options</button>
        </div>
      </article>
    </div>
  </section>
</template>
