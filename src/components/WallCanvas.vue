<script>
import { session, readPhoto, loadImage, paint, clamp, downloadScene } from '../data/preview'
export default {
  props: { art: Object, selection: Object },
  data() {
    return {
      wall: session.wall,
      marking: false,
      points: session.points,
      colour: session.colour,
      cursor: { x: 0.5, y: 0.5 },
      hasPhoto: !!session.photo,
      position: { x: 0.5, y: 0.45, scale: 100 },
      box: null,
      drag: null,
      ready: false,
      busy: false,
      error: '',
      version: 0,
      background: null,
      print: null,
      active: true,
    }
  },
  watch: {
    colour(value) {
      session.colour = value
      this.draw()
    },
    selection() {
      this.draw()
    },
    wall() {
      this.marking = false
      this.drag = null
      session.wall = this.wall
      this.load()
    },
  },
  mounted() {
    this.load()
  },
  beforeUnmount() {
    this.active = false
    this.version++
  },
  methods: {
    async load() {
      const version = ++this.version
      this.error = ''
      this.ready = false
      this.background = null
      const canvas = this.$refs.canvas
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      try {
        const bg =
          this.wall === 'photo'
            ? session.photo
            : this.wall === 'navy'
              ? null
              : await loadImage('/walls/' + this.wall + '.webp')
        const art = await loadImage(this.art.image)
        if (version !== this.version) return
        this.background = bg
        this.print = art
        this.ready = true
        this.draw()
      } catch {
        if (version === this.version)
          this.error = 'Unable to load this preview. Try another wall or reload.'
      }
    },
    draw() {
      if (this.ready)
        this.box = paint(
          this.$refs.canvas,
          this.background,
          this.print,
          this.selection,
          this.position,
          this.marking,
        )
      if (this.ready && this.marking) {
        const c = this.$refs.canvas,
          ctx = c.getContext('2d')
        ctx.save()
        ctx.strokeStyle = 'white'
        ctx.lineWidth = 5
        ctx.shadowColor = 'black'
        ctx.shadowBlur = 6
        ctx.strokeRect(this.cursor.x * c.width - 16, this.cursor.y * c.height - 16, 32, 32)
        ctx.restore()
      }
    },
    async upload(event) {
      const file = event.target.files[0]
      event.target.value = ''
      if (!file) return
      this.busy = true
      this.error = ''
      try {
        const photo = await readPhoto(file)
        if (!this.active) return
        this.points.length = 0
        this.marking = false
        session.photo = photo
        this.hasPhoto = true
        if (this.wall === 'photo') this.load()
        else this.wall = 'photo'
      } catch (error) {
        this.error = error.message
      } finally {
        this.busy = false
      }
    },
    remove() {
      this.points.length = 0
      session.photo = null
      this.hasPhoto = false
      this.error = ''
      if (this.wall === 'photo') this.wall = 'ivory'
    },
    point(event) {
      const canvas = this.$refs.canvas
      const rect = canvas.getBoundingClientRect()
      return {
        x: ((event.clientX - rect.left) * canvas.width) / rect.width,
        y: ((event.clientY - rect.top) * canvas.height) / rect.height,
      }
    },
    start(event) {
      if (!this.ready || !event.isPrimary) return
      const p = this.point(event),
        b = this.box
      if (this.marking) {
        this.cursor = { x: p.x / this.$refs.canvas.width, y: p.y / this.$refs.canvas.height }
        this.addPoint()
        return
      }
      if (p.x < b.x || p.x > b.x + b.width || p.y < b.y || p.y > b.y + b.height) return
      this.drag = { id: event.pointerId, x: p.x - b.x - b.width / 2, y: p.y - b.y - b.height / 2 }
      this.$refs.canvas.setPointerCapture(event.pointerId)
    },
    move(event) {
      if (!this.drag || this.drag.id !== event.pointerId) return
      const p = this.point(event),
        canvas = this.$refs.canvas
      this.place((p.x - this.drag.x) / canvas.width, (p.y - this.drag.y) / canvas.height)
    },
    place(x, y) {
      const c = this.$refs.canvas,
        b = this.box
      if (!this.ready) return
      const dx = b.width / (2 * c.width),
        dy = b.height / (2 * c.height)
      this.position.x = clamp(x, dx, 1 - dx)
      this.position.y = clamp(y, dy, 1 - dy)
      this.draw()
    },
    toggleMarking() {
      if (this.marking && this.points.length < 3) this.points.length = 0
      this.marking = !this.marking
      this.draw()
    },
    addPoint() {
      if (!this.marking || this.points.length >= 60) return
      this.points.push([this.cursor.x, this.cursor.y])
      this.draw()
    },
    undoPoint(all = false) {
      if (all) this.points.length = 0
      else this.points.pop()
      this.draw()
    },
    nudge(x, y) {
      if (this.marking) {
        this.cursor.x = clamp(this.cursor.x + x * 0.02, 0, 1)
        this.cursor.y = clamp(this.cursor.y + y * 0.02, 0, 1)
        this.draw()
        return
      }
      if (!this.ready) return
      const c = this.$refs.canvas,
        b = this.box
      this.place(
        (b.x + b.width / 2) / c.width + x * 0.02,
        (b.y + b.height / 2) / c.height + y * 0.02,
      )
    },
    zoom(value) {
      this.position.scale = clamp(Number(value), 35, 175)
      this.draw()
    },
    reset() {
      this.position = { x: 0.5, y: 0.45, scale: 100 }
      this.draw()
    },
    async download() {
      try {
        await downloadScene(this.$refs.canvas)
      } catch {
        this.error = 'The PNG could not be saved. Try again.'
      }
    },
  },
}
</script>
<template>
  <div class="wall-tool">
    <div class="flex flex-wrap gap-2 justify-between mb-3">
      <select aria-label="Preview wall" v-model="wall">
        <option value="ivory">Warm Ivory</option>
        <option value="green">Forest Green</option>
        <option value="navy">Deep Navy</option>
        <option v-if="hasPhoto" value="photo">My photo</option>
      </select>
      <input
        type="file"
        hidden
        ref="file"
        accept="image/jpeg,image/png,image/webp"
        @change="upload"
      />
      <button class="btn outline-btn grow" :disabled="busy" @click="$refs.file.click()">
        {{ busy ? 'Opening…' : hasPhoto ? 'Replace photo' : 'Use my photo' }}
      </button>
    </div>
    <p v-if="error" role="alert" class="mb-3 font-bold">{{ error }}</p>
    <div v-if="wall === 'photo'" class="paint-controls mb-3">
      <div class="flex flex-wrap items-center gap-3">
        <label for="tint">Wall colour</label>
        <input type="color" id="tint" v-model="colour" />
        <button class="underline" :disabled="!ready || busy" @click="toggleMarking">
          {{ marking ? 'Finish outline' : 'Outline wall' }}
        </button>
        <button v-if="marking && points.length" class="underline" @click="undoPoint()">
          Undo point
        </button>
        <button v-if="points.length" class="underline" @click="undoPoint(true)">Clear tint</button>
      </div>
      <p v-if="marking" role="status" class="text-sm">
        Mark at least three corners in order. Tap the photo or use arrow keys and Enter on the
        canvas. {{ points.length }} of 60 points.
      </p>
    </div>
    <div class="bg-[#ede7dc]">
      <canvas
        ref="canvas"
        :class="{ marking }"
        @keydown.enter.prevent="addPoint"
        width="1500"
        height="1000"
        tabindex="0"
        :aria-label="art.title + ' on ' + wall + ' wall'"
        aria-describedby="instructions"
        @pointerdown="start"
        @pointermove="move"
        @pointerup="drag = null"
        @pointercancel="drag = null"
        @lostpointercapture="drag = null"
        @keydown.left.prevent="nudge(-1, 0)"
        @keydown.right.prevent="nudge(1, 0)"
        @keydown.up.prevent="nudge(0, -1)"
        @keydown.down.prevent="nudge(0, 1)"
      >
        Preview of {{ art.title }}. Use the controls below to change position and scale.</canvas
      >
      <div class="flex items-center px-2 gap-1">
        <label for="scale" class="text-sm">Scale {{ position.scale }}%</label>
        <button aria-label="Reduce scale" class="size-11 text-xl" @click="zoom(position.scale - 5)">
          −
        </button>
        <input
          id="scale"
          type="range"
          min="35"
          max="175"
          step="5"
          :value="position.scale"
          @input="zoom($event.target.value)"
        />
        <button
          aria-label="Increase scale"
          class="size-11 text-xl"
          @click="zoom(position.scale + 5)"
        >
          +
        </button>
      </div>
      <div class="flex items-center justify-center flex-wrap pb-2">
        <button
          v-for="[name, x, y, symbol] in [
            ['left', -1, 0, '←'],
            ['up', 0, -1, '↑'],
            ['down', 0, 1, '↓'],
            ['right', 1, 0, '→'],
          ]"
          :key="name"
          :aria-label="(marking ? 'Move cursor ' : 'Move ') + name"
          class="size-11 text-xl"
          @click="nudge(x, y)"
        >
          {{ symbol }}
        </button>
        <button class="underline p-2 min-h-11" @click="place(0.5, 0.5)">Centre</button>
        <button class="underline p-2 min-h-11" @click="reset">Reset</button>
      </div>
    </div>
    <p id="instructions" class="text-sm mt-3">
      {{
        marking
          ? 'Finish the outline to move the print and download.'
          : 'Drag the print or use the arrows.'
      }}
      Scale is approximate. Reset restores position and scale only.
    </p>
    <p class="text-sm my-3">
      JPG, PNG or WebP up to 10 MB. Your photo stays in this tab until you remove it, refresh or
      close the tab.
    </p>
    <button v-if="hasPhoto" class="underline mb-3" :disabled="busy" @click="remove">
      Remove photo
    </button>
    <button class="btn outline-btn w-full" :disabled="!ready || busy || marking" @click="download">
      Download preview · PNG
    </button>
  </div>
</template>
