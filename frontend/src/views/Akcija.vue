<template>
  <div class="min-h-screen bg-white" style="padding-top: 190px; padding-bottom: 4rem">
    <div class="container mx-auto px-6">
      <p v-if="loading" class="text-center text-gray-500">Učitavanje...</p>
      <AkcijaContent
        v-else
        :naslov="akcija.naslov"
        :tekst="akcija.tekst"
        :slike="akcija.slike"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";
import AkcijaContent from "../components/AkcijaContent.vue";

const loading = ref(true);
const akcija = ref({ naslov: "", tekst: "", slike: [] });

onMounted(async () => {
  try {
    const { data } = await api.get("/akcija");
    akcija.value = data;
  } catch (e) {
    console.error("Failed to load akcija", e);
  } finally {
    loading.value = false;
  }
});
</script>
