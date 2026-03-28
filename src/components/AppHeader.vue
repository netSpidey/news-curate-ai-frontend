<template>
  <header class="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-soft backdrop-blur">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="max-w-2xl">
        <p class="text-sm uppercase tracking-[0.35em] text-sky-200/80">News Topic Visualizer</p>
        <h1 class="mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Explore recent coverage and turn headlines into AI illustrations.
        </h1>
        <p class="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
          Search live news by topic, keep a searchable history, and generate editorial-style
          concept art from individual headlines.
        </p>
      </div>
      <div class="rounded-3xl border border-orange-300/30 bg-orange-400/10 px-4 py-3 text-sm text-orange-100">
        Article images can be missing from providers, so cards automatically fall back to a branded placeholder.
      </div>
    </div>
  </header>
</template>
