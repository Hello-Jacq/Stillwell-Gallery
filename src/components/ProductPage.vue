<script>
import WallCanvas from './WallCanvas.vue'
import { prints } from '../data/catalogue'
import QuantityControl from './QuantityControl.vue'
import { sizes, frames, mats, unitPrice } from '../data/shop'
export default {
  components: { QuantityControl, WallCanvas },
  props: { art: Object, page: String, initial: Object },
  emits: ['add', 'close', 'preview'],
  data() {
    return {
      prints,
      sizes,
      frames,
      mats,
      size: this.initial?.size ?? (this.page === 'space' ? sizes[1] : sizes[0]),
      presentation: this.initial?.presentation ?? (this.page === 'space' ? 'Framed' : 'Print only'),
      mat: this.initial?.mat ?? 'Warm Ivory',
      frame: this.initial?.frame ?? 'Dark Walnut',
      quantity: this.initial?.quantity ?? 1,
    }
  },
  methods: {
    changePrint(number) {
      location.hash = 'space/' + number
    },
  },
  computed: {
    inSpace() {
      return this.page === 'space'
    },
    framed() {
      return this.presentation === 'Framed'
    },
    selection() {
      return {
        number: this.art.number,
        size: this.size,
        presentation: this.presentation,
        mat: this.framed ? this.mat : null,
        frame: this.framed ? this.frame : null,
        quantity: this.quantity,
      }
    },
    price() {
      return unitPrice(this.selection)
    },
    style() {
      return {
        borderColor: frames[this.frame],
        backgroundColor: mats[this.mat],
        padding: this.mat === 'No matting' ? '0' : '6%',
      }
    },
  },
}
</script>
<template>
  <div :class="inSpace ? 'space-layout grid gap-7 lg:gap-12' : 'product-body'">
    <WallCanvas v-if="inSpace" :art="art" :selection="selection" />
    <div v-else class="artwork-panel">
      <div class="studio">
        <div :class="framed ? 'frame-preview' : 'bare'" :style="framed ? style : {}">
          <img :src="art.image" :alt="art.description || art.title" />
        </div>
      </div>
      <button
        v-if="art.room"
        class="btn outline-btn mt-4 w-full"
        @click="$emit('preview', selection)"
      >
        Wall preview
      </button>
    </div>
    <div class="information options">
      <div v-if="inSpace" class="mb-5">
        <label for="pick" class="font-semibold">Change print</label>
        <select
          id="pick"
          class="block w-full mt-2"
          :value="art.number"
          @change="changePrint($event.target.value)"
        >
          <option v-for="item in prints" :key="item.number" :value="item.number">
            {{ item.title }}
          </option>
        </select>
      </div>
      <h2 id="detail-title" class="heading">{{ art.title }}</h2>
      <p class="my-2">{{ art.artist }}</p>
      <template v-if="art.room">
        <p class="description">{{ art.description }}</p>
        <p class="font-display text-3xl border-t border-bronze mt-5 pt-4" aria-live="polite">
          ${{ price }} <small class="text-base">USD each</small>
        </p>
        <fieldset>
          <legend>Print size (inches)</legend>
          <div class="flex gap-2">
            <label v-for="s in sizes" :key="s" class="choice grow"
              ><input type="radio" name="size" v-model="size" :value="s" class="sr-only" /><span
                class="btn"
                >{{ s }}</span
              ></label
            >
          </div>
        </fieldset>
        <fieldset>
          <legend>Presentation</legend>
          <div class="flex gap-2">
            <label v-for="type in ['Print only', 'Framed']" :key="type" class="choice grow"
              ><input
                type="radio"
                name="presentation"
                v-model="presentation"
                :value="type"
                class="sr-only"
              /><span class="btn">{{ type }}</span></label
            >
          </div>
        </fieldset>
        <template v-if="framed">
          <fieldset>
            <legend>Matting · {{ mat }}</legend>
            <div class="flex gap-2">
              <label class="swatch" v-for="(colour, name) in mats" :key="name" :title="name">
                <input
                  type="radio"
                  name="mat"
                  :value="name"
                  v-model="mat"
                  class="sr-only"
                  :aria-label="name"
                />
                <span :style="{ backgroundColor: colour }">{{
                  name === 'No matting' ? '╱' : ''
                }}</span></label
              >
            </div>
          </fieldset>
          <fieldset>
            <legend>Frame finish · {{ frame }}</legend>
            <div class="flex gap-2">
              <label class="swatch" v-for="(colour, name) in frames" :key="name" :title="name">
                <input
                  type="radio"
                  name="finish"
                  :value="name"
                  v-model="frame"
                  class="sr-only"
                  :aria-label="name" />
                <span :style="{ backgroundColor: colour }"></span
              ></label>
            </div>
          </fieldset>
        </template>
        <div class="flex flex-wrap gap-2 justify-between items-center my-5">
          <QuantityControl
            :count="quantity"
            :title="art.title"
            @change="quantity = $event"
          /><strong aria-live="polite">${{ quantity * price }} USD</strong>
        </div>
        <button class="btn w-full" @click="$emit('add', selection)">Add to Cart</button>
      </template>
      <p v-else class="my-6">Available for viewing only.</p>
      <button v-if="!inSpace" class="back" @click="$emit('close')">
        {{
          page === 'home'
            ? 'Back to room'
            : page === 'discover'
              ? 'Back to results'
              : 'Back to Gallery'
        }}
      </button>
      <details class="mt-3">
        <summary>Artwork details</summary>
        <p>Cleveland Museum of Art</p>
        <p>Accession {{ art.number }}</p>
        <p>CC0 Public Domain</p>
      </details>
    </div>
  </div>
</template>
