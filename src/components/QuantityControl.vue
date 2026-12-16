<script>
export default {
  props: {
    count: Number,
    title: String,
    min: { type: Number, default: 1 },
    max: { type: Number, default: 999 },
  },
  emits: ['change'],
}
</script>
<template>
  <div class="inline-flex items-center border border-bronze">
    <button
      class="size-11 text-xl"
      :disabled="count <= min"
      :aria-label="'Decrease quantity for ' + title"
      @click="$emit('change', count - 1)"
    >
      −
    </button>
    <span class="min-w-9 text-center" aria-live="polite">{{ count }}</span>
    <button
      class="size-11 text-xl"
      :disabled="count >= max"
      :aria-label="'Increase quantity for ' + title"
      @click="$emit('change', count + 1)"
    >
      +
    </button>
  </div>
</template>
