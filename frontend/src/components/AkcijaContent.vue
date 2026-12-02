<template>
  <div class="akcija-content">
    <h1 class="akcija-title">{{ naslov || "AKCIJA" }}</h1>
    <p v-if="tekst" class="akcija-text">{{ tekst }}</p>
    <div v-if="slike.length" class="akcija-grid">
      <img
        v-for="(src, i) in slike"
        :key="i"
        :src="src"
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
  font-size: 2.25rem;
  font-weight: 800;
  color: #c0392b;
  margin-bottom: 1rem;
  text-align: center;
}
.akcija-text {
  white-space: pre-line;
  text-align: center;
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  color: inherit;
}
.akcija-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}
.akcija-img {
  width: 100%;
  border-radius: 0.75rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}
.akcija-empty {
  text-align: center;
  color: #888;
}
</style>
