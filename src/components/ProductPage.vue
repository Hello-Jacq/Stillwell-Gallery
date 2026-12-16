<script>
import QuantityControl from './QuantityControl.vue'
import { sizes, frames, mats, unitPrice } from '../data/shop'
export default {
  components: { QuantityControl },
  props: { art: Object, page: String },
  emits: ['add', 'close'],
  data() {
    return {
      sizes,
      frames,
      mats,
      size: sizes[0],
      presentation: 'Print only',
      mat: 'Warm Ivory',
      frame: 'Dark Walnut',
      quantity: 1,
    }
  },
  computed: {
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
  <div class="product-body">
    <div class="artwork-panel">
      <div class="studio">
        <div :class="framed ? 'frame-preview' : 'bare'" :style="framed ? style : {}">
          <img :src="art.image" :alt="art.description || art.title" />
        </div>
      </div>
      <a
        v-if="art.room"
        class="btn outline-btn mt-4"
        @click="$emit('close')"
        :href="'#home/' + art.room + '/' + art.view"
        >Wall preview</a
      >
    </div>
    <div class="information options">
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
      <button class="back" @click="$emit('close')">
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
        <p>Accession {{ art.number }}</p>
        <p>CC0 Public Domain</p>
      </details>
    </div>
  </div>
</template>
