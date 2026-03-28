<script setup lang="ts">
defineProps<{
  imageUrl?: string;
  label: string;
  errorMessage?: string;
  loading?: boolean;
}>();
</script>

<template>
  <div class="mt-4 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
    <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-200/80">
      {{ label }}
    </p>

    <div
      v-if="loading"
      class="flex min-h-56 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-900/80 text-slate-300"
    >
      Generating image...
    </div>

    <div
      v-else-if="errorMessage"
      class="rounded-2xl border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-100"
    >
      {{ errorMessage }}
      <div class="mt-2 text-rose-200/80">
        The article remains available even if AI image generation fails.
      </div>
    </div>

    <img
      v-else-if="imageUrl"
      :src="imageUrl"
      :alt="label"
      class="w-full rounded-2xl border border-white/10 object-cover shadow-soft"
    />

    <div
      v-else
      class="flex min-h-56 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-900/80 text-slate-400"
    >
      No AI image generated yet.
    </div>
  </div>
</template>
