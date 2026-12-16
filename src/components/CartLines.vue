<script>
import QuantityControl from './QuantityControl.vue'
export default {
  components: { QuantityControl },
  props: { lines: Array, readonly: Boolean },
  emits: ['update'],
}
</script>
<template>
  <ul>
    <li v-for="line in lines" :key="line.key" class="order-line">
      <img :src="line.art.image" alt="" />
      <div class="min-w-0 grow">
        <div class="flex justify-between gap-2">
          <h3 class="font-display text-xl">{{ line.art.title }}</h3>
          <strong>${{ line.subtotal }}</strong>
        </div>
        <div class="text-sm leading-relaxed my-2">
          <p>{{ line.size }} in · {{ line.presentation }}</p>
          <p v-if="line.frame">{{ line.mat }} · {{ line.frame }}</p>
          <p>{{ line.quantity }} × ${{ line.unit }}</p>
        </div>
        <div v-if="!readonly" class="flex flex-wrap items-center justify-between gap-1">
          <QuantityControl
            :title="line.art.title"
            :count="line.quantity"
            :min="0"
            @change="$emit('update', line.key, $event)"
          />
          <button
            class="underline min-h-11"
            :aria-label="'Remove ' + line.art.title"
            @click="$emit('update', line.key, 0)"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  </ul>
</template>
