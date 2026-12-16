<script>
import { rooms } from '../data/catalogue'
export default {
  props: { roomId: String, side: Number },
  emits: ['select'],
  data() {
    return { rooms, dismissed: null }
  },
  computed: {
    room() {
      return rooms.find((item) => item.id === this.roomId)
    },
    wall() {
      return this.room.views[this.side]
    },
  },
  methods: {
    move(step) {
      const next = (rooms.indexOf(this.room) + step + rooms.length) % rooms.length
      location.hash = 'home/' + rooms[next].id + '/0'
    },
    position([x, y, w, h]) {
      return { left: x + '%', top: y + '%', width: w + '%', height: h + '%' }
    },
  },
}
</script>
<template>
  <section aria-label="Room tour">
    <div class="scene">
      <div class="relative">
        <img
          class="block w-full"
          :src="wall.image"
          :alt="room.name + (side ? ', opposite wall' : ', first wall')"
          fetchpriority="high"
        />
        <button
          v-for="art in wall.prints"
          :key="art.number"
          class="spot"
          :class="{ dismissed: dismissed === art.number, edge: art.box[0] > 75 }"
          @mouseenter="dismissed = null"
          @focus="dismissed = null"
          @keydown.esc="dismissed = art.number"
          :style="position(art.box)"
          :aria-label="art.title + ' by ' + art.artist"
          @click="$emit('select', art)"
        >
          <span class="caption"
            ><strong>{{ art.title }}</strong
            ><small>{{ art.artist }}</small></span
          >
        </button>
      </div>
      <button class="arrow left-2" aria-label="Previous room" @click="move(-1)">‹</button>
      <button class="arrow right-2" aria-label="Next room" @click="move(1)">›</button>
    </div>
    <div class="rail wrap">
      <div class="room-info">
        <h1 class="room-name" aria-live="polite">
          {{ room.name }}<span class="sr-only">, wall {{ side + 1 }} of 2</span>
        </h1>
        <div class="flex justify-center">
          <a
            v-for="(_, i) in room.views"
            :key="i"
            class="dot"
            :aria-current="i === side ? 'true' : undefined"
            :aria-label="'Show wall ' + (i + 1)"
            :href="'#home/' + room.id + '/' + i"
          ></a>
        </div>
        <div class="prints">
          <button
            v-for="art in wall.prints"
            :key="art.number"
            class="thumb"
            :aria-label="art.title + ' by ' + art.artist"
            @click="$emit('select', art)"
          >
            <img :src="art.image" alt="" class="mx-auto mb-2 h-12 w-20 object-contain" />
            {{ art.title }}<span class="artist block">{{ art.artist }}</span>
          </button>
        </div>
      </div>
      <a class="btn" :href="'#gallery/' + room.id">Shop this room</a>
      <a class="btn" href="#gallery">Explore the gallery</a>
    </div>
  </section>
</template>
