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

    <h2 class="choices">The Collection</h2>
    <div class="filters flex flex-wrap gap-3 items-center mb-8">
      <input
        class="grow min-w-0 w-full sm:w-48 sm:max-w-md"
        type="search"
        aria-label="Search by title or artist"
        placeholder="Search by title or artist"
        v-model="term"
      />
      <a class="discover sm:ml-auto" href="#gallery/discover"
        >Discover more artwork <span aria-hidden="true">→</span></a
      >
      <span role="status"
        >{{ visible.length }} {{ visible.length === 1 ? 'print' : 'prints' }}</span
      >
      <select aria-label="Filter by room" :value="filter" @change="changeRoom($event.target.value)">
        <option value="">All rooms</option>
        <option v-for="room in rooms" :key="room.id" :value="room.id">{{ room.name }}</option>
      </select>
      <select aria-label="Sort prints" v-model="sort">
        <option value="featured">Sort by Featured</option>
        <option value="title">Sort by Title</option>
        <option value="artist">Sort by Artist</option>
      </select>
    </div>
    <p v-if="!visible.length">
      No matching prints.
      <button class="underline" @click="resetFilters">Show all prints</button>
    </p>
    <div class="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      <article v-for="art in visible" :key="art.number" class="card flex flex-col items-center">
        <button class="w-full" @click="$emit('select', art)">
          <img class="art" :src="art.image" :alt="art.description" loading="lazy" />
          <span class="block font-display text-2xl mt-4">{{ art.title }}</span>
        </button>
        <p>{{ art.artist }}</p>
        <p class="text-sm my-2 description">{{ art.description }}</p>
        <p class="mt-auto mb-4 text-sm font-semibold">From ${{ art.price }} USD</p>
        <div class="grid grid-cols-2 gap-3 w-full">
          <a class="btn outline-btn" :href="'#home/' + art.room + '/' + art.view">Wall preview</a>
          <button class="btn" @click="$emit('select', art)">Choose options</button>
        </div>
      </article>
    </div>
  </section>
</template>
