<template>
  <div class="akcija-content">
    <h1 class="akcija-title">{{ naslov || "AKCIJA" }}</h1>
    <p v-if="tekst" class="akcija-text">{{ tekst }}</p>
    <div v-if="slike.length" class="akcija-grid">
      <img
        v-for="(src, i) in slike"
        :key="i"
        :src="src"
        data-zoom="caption" tabindex="0"
        :alt="`${naslov || 'Akcija'} - slika ${i + 1}`"
        class="akcija-img"
      />
    </div>
    <p v-if="!naslov && !tekst && !slike.length" class="akcija-empty">
      Trenutno nema aktivnih akcija.
    </p>
  </div>
</template>

<script setup>
defineProps({
  naslov: { type: String, default: "" },
  tekst: { type: String, default: "" },
  slike: { type: Array, default: () => [] },
});
</script>

<style scoped>
.akcija-content {
  max-width: 64rem;
  margin: 0 auto;
}
.akcija-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900;
  line-height: 0.95;
  text-transform: uppercase;
  color: #fff;
  background: var(--red);
  padding: 1.5rem 1.75rem 1.25rem;
  border-bottom: 12px solid var(--yellow);
  margin-bottom: 1.75rem;
  overflow-wrap: anywhere;
}
.akcija-text {
  white-space: pre-line;
  font-size: 1.2rem;
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 48rem;
}
.akcija-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1.25rem;
}
.akcija-img {
  width: 100%;
  background: #fff;
  border: 2px solid var(--graphite);
  box-shadow: 8px 8px 0 var(--graphite);
}
.akcija-empty {
  text-align: center;
  color: var(--muted);
}
</style>
